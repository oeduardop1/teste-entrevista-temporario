import { ForbiddenError, requireRole } from "@/lib/auth";
import { listAppointmentsByMonth } from "@/lib/appointments";
import { toCsv } from "@/lib/csv";
import { FINANCE_EXPORT_HEADERS, buildFinanceExportRows } from "@/lib/finance-export";
import { parseMonth } from "@/lib/month";

export async function GET(request: Request) {
  try {
    await requireRole("finance", "admin");
  } catch (error) {
    if (error instanceof ForbiddenError) return new Response("Acesso negado", { status: 403 });
    throw error;
  }

  const month = parseMonth(new URL(request.url).searchParams.get("mes"));
  if (!month) return new Response("Parâmetro 'mes' inválido. Use o formato AAAA-MM.", { status: 400 });

  const rows = buildFinanceExportRows(listAppointmentsByMonth(month.year, month.month));
  const csv = toCsv([FINANCE_EXPORT_HEADERS, ...rows]);

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="financeiro-${month.key}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
