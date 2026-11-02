import { describe, expect, it } from "vitest";
import { findAppointment, listAppointmentsByMonth } from "./appointments";

describe("listAppointmentsByMonth", () => {
  it("returns only the appointments of the given month", () => {
    const november = listAppointmentsByMonth(2026, 11);
    expect(november.map((a) => a.id)).toEqual(["a1", "a2", "a3", "a4", "a5"]);
  });

  it("returns an empty list for a month without appointments", () => {
    expect(listAppointmentsByMonth(2025, 1)).toEqual([]);
  });
});

describe("findAppointment", () => {
  it("finds an appointment by id", () => {
    expect(findAppointment("a2")?.patient.name).toBe("Rafael Nogueira");
  });

  it("returns undefined for an unknown id", () => {
    expect(findAppointment("nope")).toBeUndefined();
  });
});
