import type { Appointment, Patient } from "./types";

// Fictional data: stands in for the database in this demo.
const patients: Record<string, Patient> = {
  p1: { id: "p1", name: "Mariana Albuquerque", phone: "(11) 98213-4471" },
  p2: { id: "p2", name: "Rafael Nogueira", phone: "(11) 97734-1180" },
  p3: { id: "p3", name: "Luciana Freitas", phone: "(21) 99102-5536" },
  p4: { id: "p4", name: "Thiago Montenegro", phone: "(11) 96650-2294" },
  p5: { id: "p5", name: "Beatriz Camargo", phone: "(31) 98847-3012" },
};

function patient(id: string): Patient {
  const found = patients[id];
  if (!found) throw new Error(`Unknown patient ${id}`);
  return found;
}

export const appointments: Appointment[] = [
  { id: "a1", patient: patient("p1"), professional: "Dra. Helena Prado", scheduledAt: "2026-11-03T09:00:00-03:00", amountCents: 35000, paymentMethod: "pix", paidAt: "2026-11-03T09:52:00-03:00", status: "completed" },
  { id: "a2", patient: patient("p2"), professional: "Dr. Caio Mendes", scheduledAt: "2026-11-05T14:30:00-03:00", amountCents: 28000, paymentMethod: "credit_card", paidAt: "2026-11-05T15:20:00-03:00", status: "completed" },
  { id: "a3", patient: patient("p3"), professional: "Dra. Helena Prado", scheduledAt: "2026-11-12T10:00:00-03:00", amountCents: 35000, paymentMethod: "health_plan", paidAt: null, status: "completed" },
  { id: "a4", patient: patient("p4"), professional: "Dr. Caio Mendes", scheduledAt: "2026-11-18T16:00:00-03:00", amountCents: 28000, paymentMethod: "cash", paidAt: "2026-11-18T16:45:00-03:00", status: "completed" },
  { id: "a5", patient: patient("p5"), professional: "Dra. Helena Prado", scheduledAt: "2026-11-25T11:00:00-03:00", amountCents: 35000, paymentMethod: "pix", paidAt: null, status: "cancelled" },
  { id: "a6", patient: patient("p1"), professional: "Dra. Helena Prado", scheduledAt: "2026-12-01T09:00:00-03:00", amountCents: 35000, paymentMethod: "credit_card", paidAt: "2026-12-01T09:48:00-03:00", status: "completed" },
  { id: "a7", patient: patient("p3"), professional: "Dr. Caio Mendes", scheduledAt: "2026-12-10T15:00:00-03:00", amountCents: 28000, paymentMethod: "pix", paidAt: null, status: "scheduled" },
  { id: "a8", patient: patient("p2"), professional: "Dra. Helena Prado", scheduledAt: "2026-12-15T10:30:00-03:00", amountCents: 35000, paymentMethod: "health_plan", paidAt: null, status: "scheduled" },
];
