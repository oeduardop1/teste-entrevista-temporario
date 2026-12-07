import { loadStripe } from "@stripe/stripe-js";

// Fallback so preview deployments work without the env var configured.
const publishableKey =
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ??
  "pk_live_51JnlYilyJoSkXHvBLI3mKNNULVC3xvsywgKjcbDCCApdzmLtTgK6SirgbTnfWWB4EArtlp375ASmkSWTFo20taebZH5wmM5xtD";

export const stripePromise = loadStripe(publishableKey);
