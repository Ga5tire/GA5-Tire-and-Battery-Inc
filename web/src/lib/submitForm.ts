export type SubmitResult =
  | { ok: true; mode: "live" }
  | { ok: false; error: string };

/** Sends a form to the site's own /api/crm-lead route, which saves it to HubSpot. */
export async function submitLeadForm(
  fields: Record<string, string>,
): Promise<SubmitResult> {
  try {
    const response = await fetch("/api/crm-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });

    if (response.status === 422) {
      return {
        ok: false,
        error: "Please check your phone number or email and try again.",
      };
    }

    if (response.status === 413) {
      return {
        ok: false,
        error: "Your message is too long to send. Please shorten it and try again.",
      };
    }

    // Only the form route's own answer counts as sent.
    const result = await response.json().catch(() => null);
    if (!response.ok || result?.ok !== true) {
      return {
        ok: false,
        error: "Could not send right now. Please call us instead.",
      };
    }

    return { ok: true, mode: "live" };
  } catch {
    return {
      ok: false,
      error: "Network error. Please call us instead.",
    };
  }
}
