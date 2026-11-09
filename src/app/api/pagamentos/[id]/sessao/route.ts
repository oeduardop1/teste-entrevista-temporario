import { ForbiddenError, requireRole } from "@/lib/auth";
import { findAppointment } from "@/lib/appointments";
import { getStripe } from "@/lib/stripe-server";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireRole("reception", "admin");
  } catch (error) {
    if (error instanceof ForbiddenError) return new Response("Acesso negado", { status: 403 });
    throw error;
  }

  const { id } = await params;
  const appointment = findAppointment(id);
  if (!appointment) return new Response("Atendimento não encontrado", { status: 404 });
  if (appointment.status === "cancelled" || appointment.paidAt) {
    return new Response("Atendimento não pode ser cobrado", { status: 409 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const session = await getStripe().checkout.sessions.create({
    ui_mode: "embedded_page",
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "brl",
          unit_amount: appointment.amountCents,
          product_data: { name: `Consulta — ${appointment.professional}` },
        },
      },
    ],
    metadata: { appointmentId: appointment.id },
    return_url: `${appUrl}/pagamentos/${appointment.id}?status=concluido`,
  });

  return Response.json({ clientSecret: session.client_secret });
}
