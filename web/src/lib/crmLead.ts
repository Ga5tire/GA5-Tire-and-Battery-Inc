/**
 * Saves a website form to HubSpot (server only).
 *
 * 1. Finds the customer by email, then by phone, or adds them.
 * 2. Adds a follow-up task. HubSpot emails its reminder to the person below, which is the shop's
 *    notice that a request came in, so the task carries every detail.
 * 3. Adds the same details to the customer's page as a note.
 */
const API = "https://api.hubapi.com";
const VERSION = "2026-09";

/** HubSpot user who gets the task and its email. To change it, set HUBSPOT_OWNER_ID in the host's settings. */
const defaultOwnerId = "108808466";

export type Lead = Record<string, unknown>;
type Contact = { id: string; properties?: Record<string, string | null> };

const text = (value: unknown, max = 2000) =>
  typeof value === "string" || typeof value === "number" ? String(value).trim().slice(0, max) : "";
const phoneDigits = (value: string) => value.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r?\n/g, "<br>");

const FORMS: Record<string, string> = {
  "contact-message": "Website message",
  "tire-order": "Tire request",
  "battery-order": "Battery request",
  "service-request": "Service request",
  "installer-partner": "Installer application",
  "mailing-list": "Mailing list signup",
};

const LABELS: [key: string, label: string][] = [
  ["name", "Name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["service", "Service"],
  ["batteryService", "Battery service"],
  ["productName", "Product"],
  ["size", "Size"],
  ["tireSize", "Tire size"],
  ["quantity", "Quantity"],
  ["source", "Tires or battery from"],
  ["vehicle", "Vehicle or product"],
  ["installLabel", "Delivery or installation"],
  ["couponRedemption", "Coupon requested"],
  ["couponCode", "Coupon code"],
  ["location", "Location"],
  ["city", "City"],
  ["zip", "ZIP code"],
  ["zipCoverage", "Service area"],
  ["preferredDate", "Preferred date"],
  ["preferredTime", "Preferred time"],
  ["estimatedServiceTotal", "Estimated service total"],
  ["experience", "Experience"],
  ["message", "Message"],
  ["notes", "Notes"],
];

export function mapLead(lead: Lead) {
  const formType = text(lead.formType);
  const title = FORMS[formType];
  if (!title) return null;

  const email = isEmail(text(lead.email)) ? text(lead.email, 200).toLowerCase() : "";
  const phone = phoneDigits(text(lead.phone)).length === 10 ? text(lead.phone, 40) : "";
  if (!email && !phone) return null;

  const name = text(lead.name, 120) || text(lead.customerName, 120);
  const [firstName = "", ...rest] = name.split(/\s+/);
  const typedVehicle =
    text(lead.vehicle, 200) ||
    [lead.vehicleYear, lead.vehicleMake, lead.vehicleModel].map((part) => text(part, 60)).filter(Boolean).join(" ");
  // The shop forms have one "vehicle or product size" box, so a tire size typed there goes to the tire size field.
  const sizePattern = /\b(?:P|LT)?\d{3}\/\d{2}\s?Z?R\s?\d{2}\b/i;
  const tireSize = text(lead.tireSize, 40) || typedVehicle.match(sizePattern)?.[0] || "";
  const vehicle = typedVehicle.replace(sizePattern, "").replace(/^[\s,;-]+|[\s,;-]+$/g, "");

  const contact: Record<string, string> = {};
  const put = (key: string, value: string) => {
    if (value) contact[key] = value;
  };
  put("email", email);
  put("phone", phone);
  put("firstname", firstName);
  put("lastname", rest.join(" "));
  put("zip", /^\d{5}$/.test(text(lead.zip)) ? text(lead.zip) : "");
  if (formType !== "installer-partner") {
    put("vehicle", vehicle);
    put("tire_size", tireSize);
  }

  const shown: Lead = { ...lead, name, vehicle: typedVehicle };
  // The shop forms repeat every field inside "notes".
  if (formType === "tire-order" || formType === "battery-order") delete shown.notes;
  if (shown.location === shown.zip) delete shown.location;
  if (shown.couponRedemption === "no") delete shown.couponRedemption;

  const details = LABELS.map(([key, label]) => [label, text(shown[key])])
    .filter(([, value]) => value)
    .map(([label, value]) => `<b>${label}:</b> ${escapeHtml(value)}`);

  return {
    formType,
    title,
    email,
    phone,
    who: name || email || phone,
    contact,
    html: [`<b>${title}</b> from the website`, ...details].join("<br>"),
  };
}

type Options = { ownerId?: string; fetcher?: typeof fetch; now?: Date; retryDelayMs?: number };

export async function saveLead(lead: Lead, token: string, options: Options = {}) {
  const { fetcher = fetch, now = new Date(), retryDelayMs = 700 } = options;
  const ownerId = options.ownerId || defaultOwnerId;
  const mapped = mapLead(lead);
  if (!mapped) return { saved: false as const };

  const send = async (method: string, path: string, body?: unknown) => {
    const request = () =>
      fetcher(`${API}${path}`, {
        method,
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(8000),
      });
    let response = await request();
    // HubSpot was busy and did nothing, so asking again can't save the request twice.
    if (response.status === 429 || response.status === 503) {
      await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
      response = await request();
    }
    return { status: response.status, ok: response.ok, body: await response.text() };
  };
  const must = async (method: string, path: string, body?: unknown) => {
    const result = await send(method, path, body);
    if (!result.ok) throw new Error(`HubSpot ${method} ${path.split("?")[0]} ${result.status}: ${result.body.slice(0, 300)}`);
    return result.body ? JSON.parse(result.body) : {};
  };

  const contacts = `/crm/objects/${VERSION}/contacts`;
  const fields = ["email", "phone", "firstname", "lastname", "zip", "vehicle", "tire_size"];

  const byEmail = async (): Promise<Contact | undefined> => {
    const path = `${contacts}/${encodeURIComponent(mapped.email)}?idProperty=email&properties=${fields.join(",")}`;
    const result = await send("GET", path);
    if (result.status === 404 || result.status === 400) return undefined;
    if (!result.ok) throw new Error(`HubSpot contact lookup ${result.status}: ${result.body.slice(0, 300)}`);
    return JSON.parse(result.body);
  };

  let found = mapped.email ? await byEmail() : undefined;
  if (!found && mapped.phone) {
    const { results = [] } = (await must("POST", `${contacts}/search`, {
      filterGroups: [
        { filters: [{ propertyName: "hs_searchable_calculated_phone_number", operator: "EQ", value: phoneDigits(mapped.phone) }] },
      ],
      properties: fields,
      limit: 5,
    })) as { results?: Contact[] };
    // The same phone is the same customer unless both have an email and they differ.
    found = results.find(
      ({ properties }) => !mapped.email || !properties?.email || properties.email.toLowerCase() === mapped.email,
    );
  }

  let id: string;
  if (found) {
    id = found.id;
    // Fill in blanks and keep the newest vehicle and tire size. A name, phone or email the shop corrected stays.
    const current = found.properties ?? {};
    const changes = Object.fromEntries(
      Object.entries(mapped.contact).filter(
        ([key, value]) => !current[key] || ((key === "vehicle" || key === "tire_size") && current[key] !== value),
      ),
    );
    if (Object.keys(changes).length) {
      const update = await send("PATCH", `${contacts}/${id}`, { properties: changes });
      if (!update.ok) console.error("crm-lead: customer details not updated", update.status, update.body.slice(0, 300));
    }
  } else {
    const properties: Record<string, string> = {
      ...mapped.contact,
      ...(mapped.formType === "mailing-list" ? { lifecyclestage: "subscriber" } : {}),
    };
    let created = await send("POST", contacts, { properties });
    if (created.status === 400 && created.body.includes("INVALID_EMAIL")) {
      // HubSpot refused the address. The request still shows what the customer typed.
      delete properties.email;
      created = await send("POST", contacts, { properties });
    }
    const existing = created.status === 409 && mapped.email ? await byEmail() : undefined;
    if (existing) id = existing.id;
    else if (created.ok) id = JSON.parse(created.body).id;
    else throw new Error(`HubSpot new customer ${created.status}: ${created.body.slice(0, 300)}`);
  }

  const link = (associationTypeId: number) => [
    { to: { id }, types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId }] },
  ];
  const day = 24 * 60 * 60 * 1000;

  await must("POST", `/crm/objects/${VERSION}/tasks`, {
    properties: {
      hs_task_subject: `${mapped.title}: ${mapped.who}`,
      hs_task_body: mapped.html,
      hs_task_status: "NOT_STARTED",
      hs_task_priority: "MEDIUM",
      hs_task_type: mapped.phone ? "CALL" : "EMAIL",
      hs_timestamp: new Date(now.getTime() + day).toISOString(),
      hs_task_reminders: String(now.getTime() + 60 * 1000),
      hubspot_owner_id: ownerId,
    },
    associations: link(204),
  });

  // The task already holds the whole request, so a note that fails is logged and the customer still sees "sent".
  const note = await send("POST", `/crm/objects/${VERSION}/notes`, {
    properties: { hs_timestamp: now.toISOString(), hs_note_body: mapped.html },
    associations: link(202),
  });
  if (!note.ok) console.error("crm-lead: note not added", note.status, note.body.slice(0, 300));

  return { saved: true as const, id, created: !found };
}
