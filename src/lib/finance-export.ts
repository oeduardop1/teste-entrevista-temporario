import type { Appointment, PaymentMethod } from "./types";

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  pix: "Pix",
  credit_card: "Cartão de crédito",
  cash: "Dinheiro",
  health_plan: "Convênio",
};

const CLINIC_TIME_ZONE = "America/Sao_Paulo";

export const FINANCE_EXPORT_HEADERS = [
  "Data",
  "Paciente",
  "Telefone",
  "Profissional",
  "Valor (R$)",
  "Forma de pagamento",
  "Pago em",
] as const;

const dateFormatter = new Intl.DateTimeFormat("pt-BR", { timeZone: CLINIC_TIME_ZONE });

function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso));
}

// Plain number ("350,00") instead of "R$ 350,00" so Excel sums the column.
function formatAmount(amountCents: number): string {
  return (amountCents / 100).toFixed(2).replace(".", ",");
}

/** One row per billable appointment (cancelled ones are left out), ordered by date. */
export function buildFinanceExportRows(appointments: readonly Appointment[]): string[][] {
  return appointments
    .filter((appointment) => appointment.status !== "cancelled")
    .toSorted((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt))
    .map((appointment) => [
      formatDate(appointment.scheduledAt),
      appointment.patient.name,
      appointment.patient.phone,
      appointment.professional,
      formatAmount(appointment.amountCents),
      PAYMENT_METHOD_LABELS[appointment.paymentMethod],
      appointment.paidAt ? formatDate(appointment.paidAt) : "",
    ]);
}
