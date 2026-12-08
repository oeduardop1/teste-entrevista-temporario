import { ForbiddenError, requireRole } from "@/lib/auth";
import { listAppointmentsByMonth } from "@/lib/appointments";
import { currentMonth, parseMonth } from "@/lib/month";
import { formatBRL } from "@/lib/money";
import type { PaymentMethod } from "@/lib/types";

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  pix: "Pix",
  credit_card: "Cartão de crédito",
  cash: "Dinheiro",
  health_plan: "Convênio",
};

export default async function FinancePage({
  searchParams,
}: {
  searchParams: Promise<{ mes?: string }>;
}) {
  try {
    await requireRole("finance", "admin");
  } catch (error) {
    if (error instanceof ForbiddenError) return <p>Acesso restrito ao financeiro.</p>;
    throw error;
  }

  const { mes } = await searchParams;
  const month = parseMonth(mes) ?? currentMonth();
  const billable = listAppointmentsByMonth(month.year, month.month).filter((a) => a.status !== "cancelled");

  const totals = new Map<PaymentMethod, number>();
  for (const appointment of billable) {
    totals.set(appointment.paymentMethod, (totals.get(appointment.paymentMethod) ?? 0) + appointment.amountCents);
  }
  const received = billable.filter((a) => a.paidAt).reduce((sum, a) => sum + a.amountCents, 0);
  const pending = billable.filter((a) => !a.paidAt).reduce((sum, a) => sum + a.amountCents, 0);

  return (
    <main>
      <h1>Financeiro — {month.key}</h1>
      <p>
        <a href={`/api/financeiro/exportar?mes=${month.key}`} download>
          Exportar CSV
        </a>
      </p>
      <p>
        Recebido: <strong>{formatBRL(received)}</strong> · Pendente: <strong>{formatBRL(pending)}</strong>
      </p>
      <h2>Por forma de pagamento</h2>
      <ul>
        {[...totals].map(([method, total]) => (
          <li key={method}>
            {PAYMENT_METHOD_LABELS[method]}: {formatBRL(total)}
          </li>
        ))}
      </ul>
    </main>
  );
}
