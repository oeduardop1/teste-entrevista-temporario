// Excel in pt-BR uses ";" as the list separator; "," would put every row in one column.
const DELIMITER = ";";
// Without the BOM, Excel opens UTF-8 files as Windows-1252 and breaks accented names.
const UTF8_BOM = "\uFEFF";
const FORMULA_TRIGGER = /^[=+\-@\t\r]/;
const NEEDS_QUOTING = /[";\r\n]/;

function escapeCell(value: string): string {
  // Neutralizes CSV injection: a cell starting with "=" runs as a formula in Excel.
  const safe = FORMULA_TRIGGER.test(value) ? `'${value}` : value;
  return NEEDS_QUOTING.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}

export function toCsv(rows: readonly (readonly string[])[]): string {
  const body = rows.map((row) => row.map(escapeCell).join(DELIMITER)).join("\r\n");
  return `${UTF8_BOM}${body}\r\n`;
}
