import Stripe from "stripe";

// Stripe's default is 80s; a checkout page waiting that long looks frozen to the receptionist.
const STRIPE_TIMEOUT_MS = 10_000;

let client: Stripe | undefined;

export function getStripe(): Stripe {
  if (client) return client;
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) throw new Error("STRIPE_SECRET_KEY is not set");
  client = new Stripe(secretKey, { timeout: STRIPE_TIMEOUT_MS });
  return client;
}
