export type Role = "reception" | "finance" | "admin";

export type PaymentMethod = "pix" | "credit_card" | "cash" | "health_plan";

export type AppointmentStatus = "scheduled" | "completed" | "cancelled";

export interface Patient {
  id: string;
  name: string;
  phone: string;
}

export interface Appointment {
  id: string;
  patient: Patient;
  professional: string;
  /** ISO 8601 with the clinic's local offset (-03:00). */
  scheduledAt: string;
  amountCents: number;
  paymentMethod: PaymentMethod;
  paidAt: string | null;
  status: AppointmentStatus;
}
