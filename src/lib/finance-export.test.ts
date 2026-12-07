import { describe, expect, it } from "vitest";
import { listAppointmentsByMonth } from "./appointments";
import { FINANCE_EXPORT_HEADERS, buildFinanceExportRows } from "./finance-export";

describe("buildFinanceExportRows", () => {
  const rows = buildFinanceExportRows(listAppointmentsByMonth(2026, 11));

  it("leaves cancelled appointments out", () => {
    expect(rows).toHaveLength(4);
  });

  it("has one cell per header", () => {
    for (const row of rows) expect(row).toHaveLength(FINANCE_EXPORT_HEADERS.length);
  });

  it("formats a paid appointment", () => {
    expect(rows[0]).toEqual([
      "03/11/2026",
      "Mariana Albuquerque",
      "(11) 98213-4471",
      "Dra. Helena Prado",
      "350,00",
      "Pix",
      "03/11/2026",
    ]);
  });

  it("leaves 'Pago em' empty for unpaid appointments", () => {
    const healthPlan = rows.find((row) => row[5] === "Convênio");
    expect(healthPlan?.[6]).toBe("");
  });
});
