import Link from "next/link";
import { listAppointmentsByMonth } from "@/lib/appointments";
import { currentMonth, parseMonth } from "@/lib/month";
import { formatBRL } from "@/lib/money";

const STATUS_LABELS = {
  scheduled: "Agendado",
  completed: "Realizado",
  cancelled: "Cancelado",
} as const;

export default async function AgendaPage({
  searchParams,
}: {
  searchParams: Promise<{ mes?: string }>;
}) {
  const { mes } = await searchParams;
  const month = parseMonth(mes) ?? currentMonth();
  const appointments = listAppointmentsByMonth(month.year, month.month);

  return (
    <main>
      <h1>Agenda — {month.key}</h1>
      {appointments.length === 0 ? (
        <p>Nenhum atendimento neste mês.</p>
      ) : (
        <table cellPadding={8}>
          <thead>
            <tr>
              <th>Data</th>
              <th>Paciente</th>
              <th>Profissional</th>
              <th>Valor</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>{new Date(appointment.scheduledAt).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}</td>
                <td>{appointment.patient.name}</td>
                <td>{appointment.professional}</td>
                <td>{formatBRL(appointment.amountCents)}</td>
                <td>{STATUS_LABELS[appointment.status]}</td>
                <td>
                  {appointment.status !== "cancelled" && !appointment.paidAt && (
                    <Link href={`/pagamentos/${appointment.id}`}>Cobrar</Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
