import { appointments } from "./data";
import type { Appointment } from "./types";

export function listAppointmentsByMonth(year: number, month: number): Appointment[] {
  const prefix = `${year}-${String(month).padStart(2, "0")}`;
  return appointments.filter((appointment) => appointment.scheduledAt.startsWith(prefix));
}

export function findAppointment(id: string): Appointment | undefined {
  return appointments.find((appointment) => appointment.id === id);
}
