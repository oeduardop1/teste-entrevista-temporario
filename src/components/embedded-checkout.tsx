"use client";

import { useEffect, useRef, useState } from "react";
import { stripePromise } from "@/lib/stripe-client";

export function EmbeddedCheckout({ appointmentId }: { appointmentId: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let destroy: (() => void) | undefined;
    let cancelled = false;

    async function mount() {
      const stripe = await stripePromise;
      if (!stripe || cancelled || !containerRef.current) return;

      const checkout = await stripe.createEmbeddedCheckoutPage({
        fetchClientSecret: async () => {
          const response = await fetch(`/api/pagamentos/${appointmentId}/sessao`, { method: "POST" });
          if (!response.ok) throw new Error(await response.text());
          const { clientSecret } = (await response.json()) as { clientSecret: string }; // shape owned by our own route
          return clientSecret;
        },
      });

      if (cancelled) {
        checkout.destroy();
        return;
      }
      checkout.mount(containerRef.current);
      destroy = () => checkout.destroy();
    }

    mount().catch((cause: unknown) => {
      setError(cause instanceof Error ? cause.message : "Não foi possível abrir o pagamento");
    });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [appointmentId]);

  if (error) return <p role="alert">{error}</p>;
  return <div ref={containerRef} />;
}
