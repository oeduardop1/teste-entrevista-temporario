import { notFound } from "next/navigation";
import { EmbeddedCheckout } from "@/components/embedded-checkout";
import { findAppointment } from "@/lib/appointments";
import { formatBRL } from "@/lib/money";

export default async function PaymentPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ status?: string }>;
}) {
  const { id } = await params;
  const { status } = await searchParams;
  const appointment = findAppointment(id);
  if (!appointment) notFound();

  return (
    <main>
      <h1>Cobrança — {appointment.patient.name}</h1>
      <p>
        {appointment.professional} · {formatBRL(appointment.amountCents)}
      </p>
      {status === "concluido" ? <p>Pagamento concluído.</p> : <EmbeddedCheckout appointmentId={appointment.id} />}
    </main>
  );
}
