/**
 * Optional live integrations — set in Vercel env (or local .env.local).
 *
 * NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY — Stripe publishable key (pk_...)
 * STRIPE_SECRET_KEY                  — Stripe secret key (sk_...) — server only
 * STRIPE_PRICE_ID                    — Stripe Price id for Checkout (price_...)
 * NEXT_PUBLIC_STRIPE_PAYMENT_LINK    — optional Payment Link URL (https://buy.stripe.com/...)
 * HUBSPOT_SERVICE_KEY                — saves website forms to HubSpot — server only
 * HUBSPOT_OWNER_ID                   — optional HubSpot user who gets the form emails
 * NEXT_PUBLIC_SITE_URL               — canonical site origin for Stripe redirects
 */

export function getStripePaymentLink(): string | null {
  const url = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK?.trim();
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function getStripePublishableKey(): string | null {
  const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim();
  if (!key || !key.startsWith("pk_")) return null;
  return key;
}

/**
 * Website forms post to the site's own /api/crm-lead route, which saves them to HubSpot.
 * If HubSpot can't take a request, the form itself tells the customer to call.
 */
export function formsAreLive(): boolean {
  return true;
}
