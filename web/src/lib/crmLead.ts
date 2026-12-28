/**
 * Saves a website form to HubSpot (server only).
 *
 * 1. Finds the customer by email, or by phone and name together, or adds them.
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

const text = (value: unknown) =>
  typeof value === "string" || typeof value === "number" ? String(value).trim() : "";
const phoneDigits = (value: string) => value.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r?\n/g, "<br>");

/** Field on the HubSpot contact holding phone and name. HubSpot keeps it unique and finds it at once, while its search
 *  can take several seconds to show a new customer. */
const MATCH = "website_match";
/** HubSpot's limit for one note or task is 65,536 characters. */
const maxDetails = 65000;

/** First and last word of a name, so "Terry J. Testform" is the same person as "terry testform". */
const nameKey = (value: string) => {
  const words = value.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  return words.length > 1 ? `${words[0]} ${words[words.length - 1]}` : (words[0] ?? "");
};
/** One of the two names is missing, or is only the other's first name. */
const couldBeSame = (a: string, b: string) => !a || !b || a === b.split(" ")[0] || b === a.split(" ")[0];
const savedName = ({ properties }: Contact) =>
  [properties?.firstname, properties?.lastname].filter(Boolean).join(" ");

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

  const email = isEmail(text(lead.email)) ? text(lead.email).toLowerCase() : "";
  const phone = phoneDigits(text(lead.phone)).length === 10 ? text(lead.phone) : "";
  if (!email && !phone) return null;

  const name = text(lead.name) || text(lead.customerName);
  const [firstName = "", ...rest] = name.split(/\s+/);
  const typedVehicle =
    text(lead.vehicle) ||
    [lead.vehicleYear, lead.vehicleMake, lead.vehicleModel].map((part) => text(part)).filter(Boolean).join(" ");
  // The shop forms have one "vehicle or product size" box, so a tire size typed there goes to the tire size field.
  const sizePattern = /\b(?:P|LT)?\d{3}\/\d{2}\s?Z?R\s?\d{2}\b/i;
  const tireSize = text(lead.tireSize) || typedVehicle.match(sizePattern)?.[0] || "";
  // Only something with a model year goes to the vehicle field. "Group 35" or "AGM battery" stays on the request.
  const withoutSize = typedVehicle.replace(sizePattern, "").replace(/^[\s,;-]+|[\s,;-]+$/g, "");
  const vehicle = /\b(?:19|20)\d{2}\b/.test(withoutSize) && /\p{L}{2}/u.test(withoutSize) ? withoutSize : "";

  const contact: Record<string, string> = {};
  const put = (key: string, value: string) => {
    if (value) contact[key] = value;
  };
  put("email", email);
  put("phone", phone);
  put("firstname", firstName);
  put("lastname", rest.join(" "));
  put(MATCH, phone && name ? `${phoneDigits(phone)} ${nameKey(name)}` : "");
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
    name,
    who: (name || email || phone).slice(0, 120),
    contact,
    html: [`<b>${title}</b> from the website`, ...details].join("<br>"),
  };
}

type Options = { ownerId?: string; fetcher?: typeof fetch; now?: Date; retryDelayMs?: number };

export async function saveLead(lead: Lead, token: string, options: Options = {}) {
  const { fetcher = fetch, now = new Date(), retryDelayMs = 700 } = options;
  const ownerId = options.ownerId || defaultOwnerId;
  const mapped = mapLead(lead);
  if (!mapped) return { saved: false as const, status: 422 };
  if (mapped.html.length > maxDetails) return { saved: false as const, status: 413 };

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
  const fields = ["email", "phone", "firstname", "lastname", "zip", "vehicle", "tire_size", MATCH];
  const typedName = nameKey(mapped.name);

  const lookUp = async (field: string, value?: string): Promise<Contact | undefined> => {
    if (!value) return undefined;
    const path = `${contacts}/${encodeURIComponent(value)}?idProperty=${field}&properties=${fields.join(",")}`;
    const result = await send("GET", path);
    if (result.status === 404 || result.status === 400) return undefined;
    if (!result.ok) throw new Error(`HubSpot contact lookup ${result.status}: ${result.body.slice(0, 300)}`);
    return JSON.parse(result.body);
  };
  /** Adds or updates a customer. An address HubSpot refuses is left off, since the request still shows what was typed. */
  const write = async (method: string, path: string, properties: Record<string, string>) => {
    const result = await send(method, path, { properties });
    if (!properties.email || !result.body.includes("INVALID_EMAIL")) return result;
    const rest = { ...properties };
    delete rest.email;
    return rest.phone || method === "PATCH" ? send(method, path, { properties: rest }) : result;
  };

  let samePhone: Contact[] = [];
  const key = mapped.contact[MATCH];

  const find = async () => {
    const known = (await lookUp("email", mapped.email)) ?? (await lookUp(MATCH, key));
    if (known || !mapped.phone) return known;
    // Customers the shop typed in have no match field yet, so look for the phone number as well.
    const { results = [] } = (await must("POST", `${contacts}/search`, {
      filterGroups: [
        { filters: [{ propertyName: "hs_searchable_calculated_phone_number", operator: "EQ", value: phoneDigits(mapped.phone) }] },
      ],
      properties: fields,
      limit: 20,
    })) as { results?: Contact[] };
    // People share phone numbers, so the name has to agree too. An unclear match becomes a new customer.
    const exact = results.find((contact) => typedName && nameKey(savedName(contact)) === typedName);
    const possible = results.filter(
      (contact) =>
        couldBeSame(nameKey(savedName(contact)), typedName) &&
        (!mapped.email || !contact.properties?.email || contact.properties.email.toLowerCase() === mapped.email),
    );
    const found = exact ?? (possible.length === 1 ? possible[0] : undefined);
    samePhone = found ? [] : results;
    return found;
  };

  const update = async ({ id, properties: current = {} }: Contact) => {
    const saved = nameKey(savedName({ id, properties: current }));
    // Someone else using this customer's email changes nothing. Their request still shows who they are.
    if (saved !== typedName && !couldBeSame(saved, typedName) && !(key && current[MATCH] === key)) return;
    // Fill in blanks and keep the newest vehicle and tire size. A name, phone or email the shop corrected stays.
    const changes = Object.fromEntries(
      Object.entries(mapped.contact).filter(
        ([field, value]) => !current[field] || ((field === "vehicle" || field === "tire_size") && current[field] !== value),
      ),
    );
    if (!Object.keys(changes).length) return;
    let result = await write("PATCH", `${contacts}/${id}`, changes);
    if (changes[MATCH] && result.status === 400 && result.body.includes(MATCH)) {
      // This customer is already in HubSpot twice, once by email and once by phone. The request says so.
      const twin = await lookUp(MATCH, key);
      if (twin) samePhone = [twin];
      delete changes[MATCH];
      result = await write("PATCH", `${contacts}/${id}`, changes);
    }
    if (!result.ok) console.error("crm-lead: customer details not updated", result.status, result.body.slice(0, 300));
  };

  let found = await find();
  let id = found?.id ?? "";
  if (!found) {
    const details: Record<string, string> = {
      ...mapped.contact,
      ...(mapped.formType === "mailing-list" ? { lifecyclestage: "subscriber" } : {}),
    };
    let created = await write("POST", contacts, details);
    // With no phone either, there's no way to reach them, so the form asks for the address again.
    if (created.status === 400 && created.body.includes("INVALID_EMAIL")) return { saved: false as const, status: 422 };
    if (created.status === 409 || (created.status === 400 && created.body.includes(MATCH))) {
      // Another request from this customer got there first.
      found = (await lookUp("email", mapped.email)) ?? (await lookUp(MATCH, key));
      id = found?.id ?? "";
      if (!found) {
        delete details[MATCH];
        created = await write("POST", contacts, details);
      }
    }
    if (!found) {
      if (!created.ok) throw new Error(`HubSpot new customer ${created.status}: ${created.body.slice(0, 300)}`);
      id = JSON.parse(created.body).id;
    }
  }
  if (found) await update(found);

  const others = samePhone.map((contact) => savedName(contact) || contact.properties?.email || contact.id);
  const html = others.length
    ? `${mapped.html}<br><b>Other customers with this phone number:</b> ${escapeHtml(others.join(", "))}`
    : mapped.html;
  const link = (associationTypeId: number) => [
    { to: { id }, types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId }] },
  ];
  const day = 24 * 60 * 60 * 1000;

  const due = new Date(now.getTime() + day).toISOString();
  const tasks = `/crm/objects/${VERSION}/tasks`;
  try {
    await must("POST", tasks, {
      properties: {
        hs_task_subject: `${mapped.title}: ${mapped.who}`,
        hs_task_body: html,
        hs_task_status: "NOT_STARTED",
        hs_task_priority: "MEDIUM",
        hs_task_type: mapped.phone ? "CALL" : "EMAIL",
        hs_timestamp: due,
        hs_task_reminders: String(now.getTime() + 60 * 1000),
        hubspot_owner_id: ownerId,
      },
      associations: link(204),
    });
  } catch (error) {
    // HubSpot can save the task and still answer too late. Check, so the customer isn't asked to send it twice.
    const { associations } = await must("GET", `${contacts}/${id}?associations=tasks`);
    const inputs = ((associations?.tasks?.results ?? []) as { id: string }[]).map((task) => ({ id: task.id }));
    const { results = [] } = inputs.length
      ? await must("POST", `${tasks}/batch/read`, { inputs: inputs.slice(-100), properties: ["hs_timestamp"] })
      : {};
    if (!(results as Contact[]).some(({ properties }) => properties?.hs_timestamp === due)) throw error;
  }

  // The task already holds the whole request, so a note that fails is logged and the customer still sees "sent".
  try {
    await must("POST", `/crm/objects/${VERSION}/notes`, {
      properties: { hs_timestamp: now.toISOString(), hs_note_body: html },
      associations: link(202),
    });
  } catch (error) {
    console.error("crm-lead: note not added", error instanceof Error ? error.message : error);
  }

  return { saved: true as const, id, created: !found };
}
