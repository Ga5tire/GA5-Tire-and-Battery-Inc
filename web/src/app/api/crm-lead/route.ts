import { NextResponse } from "next/server";
import { saveLead, type Lead } from "@/lib/crmLead";

export const runtime = "nodejs";
export const maxDuration = 30;

const reply = (ok: boolean, status: number) => NextResponse.json({ ok }, { status });

/** Receives every website form and saves it to HubSpot. Needs HUBSPOT_SERVICE_KEY in the host's settings. */
export async function POST(request: Request) {
  // Only the site's own pages may post here.
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  let originHost = "";
  try {
    originHost = new URL(request.headers.get("origin") ?? "").host;
  } catch {}
  if (!host || originHost !== host) return reply(false, 403);

  const body = await request.text();
  if (body.length > 20000) return reply(false, 413);

  let lead: Lead;
  try {
    lead = JSON.parse(body);
  } catch {
    return reply(false, 400);
  }
  if (!lead || typeof lead !== "object" || Array.isArray(lead)) return reply(false, 400);
  // Hidden field that people never see. Anything in it came from a bot.
  if (lead._gotcha) return reply(true, 200);

  const token = process.env.HUBSPOT_SERVICE_KEY?.trim();
  if (!token) {
    console.error("crm-lead: HUBSPOT_SERVICE_KEY is not set");
    return reply(false, 503);
  }

  try {
    const result = await saveLead(lead, token, { ownerId: process.env.HUBSPOT_OWNER_ID?.trim() });
    return result.saved ? reply(true, 200) : reply(false, result.status);
  } catch (error) {
    console.error("crm-lead:", error instanceof Error ? error.message : error);
    return reply(false, 502);
  }
}
