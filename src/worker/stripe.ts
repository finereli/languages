import type { Env } from "./types";

// One-time unlock price for modules 3-8. No Stripe Product/Price needs to
// exist ahead of time - price_data is sent inline on every checkout call.
export const UNLOCK_PRICE_USD_CENTS = 2900;

async function stripeForm(env: Env, path: string, form: URLSearchParams): Promise<Response> {
  return fetch(`https://api.stripe.com/v1/${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: form,
  });
}

export interface CheckoutParams {
  uid: number;
  email: string;
  origin: string;
  anonId: string;
  utmSource?: string;
  utmCampaign?: string;
  utmContent?: string;
}

export async function createCheckoutSession(
  env: Env,
  p: CheckoutParams
): Promise<{ url: string } | { error: string }> {
  if (!env.STRIPE_SECRET_KEY) return { error: "checkout is not configured" };

  const form = new URLSearchParams({
    mode: "payment",
    customer_email: p.email,
    success_url: `${p.origin}/unlock/success`,
    cancel_url: `${p.origin}/unlock`,
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "usd",
    "line_items[0][price_data][unit_amount]": String(UNLOCK_PRICE_USD_CENTS),
    "line_items[0][price_data][product_data][name]": "Ајде! — unlock modules 3-8",
    allow_promotion_codes: "true",
    "metadata[uid]": String(p.uid),
    "metadata[anon_id]": p.anonId,
    "metadata[utm_source]": p.utmSource ?? "",
    "metadata[utm_campaign]": p.utmCampaign ?? "",
    "metadata[utm_content]": p.utmContent ?? "",
  });

  const res = await stripeForm(env, "checkout/sessions", form);
  if (!res.ok) {
    const detail = await res.text();
    return { error: `stripe error (${res.status}): ${detail.slice(0, 300)}` };
  }
  const session = (await res.json()) as { url?: string };
  if (!session.url) return { error: "stripe did not return a checkout url" };
  return { url: session.url };
}

// Stripe signs webhooks as HMAC-SHA256 over "{timestamp}.{rawBody}", sent
// as `Stripe-Signature: t=<timestamp>,v1=<hex>`. Verified by hand with Web
// Crypto so the worker doesn't need the stripe SDK as a dependency.
export async function verifyStripeSignature(
  rawBody: string,
  signatureHeader: string | undefined,
  secret: string
): Promise<boolean> {
  if (!signatureHeader) return false;
  const parts = new Map(
    signatureHeader.split(",").map((kv) => {
      const [k, v] = kv.split("=");
      return [k, v] as [string, string];
    })
  );
  const timestamp = parts.get("t");
  const v1 = parts.get("v1");
  if (!timestamp || !v1) return false;

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signed = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`${timestamp}.${rawBody}`)
  );
  const expected = [...new Uint8Array(signed)].map((b) => b.toString(16).padStart(2, "0")).join("");

  if (expected.length !== v1.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ v1.charCodeAt(i);
  return diff === 0;
}

export interface StripeWebhookEvent {
  type: string;
  data: {
    object: {
      metadata?: Record<string, string>;
    };
  };
}
