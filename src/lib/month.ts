export interface Month {
  year: number;
  /** 1-12 */
  month: number;
  /** YYYY-MM */
  key: string;
}

const MONTH_PATTERN = /^(\d{4})-(0[1-9]|1[0-2])$/;

/** Parses a `YYYY-MM` query param. Returns null when the value is missing or malformed. */
export function parseMonth(value: string | null | undefined): Month | null {
  if (!value) return null;
  const match = MONTH_PATTERN.exec(value);
  if (!match) return null;
  return { year: Number(match[1]), month: Number(match[2]), key: value };
}

export function currentMonth(now: Date = new Date()): Month {
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  return { year, month, key: `${year}-${String(month).padStart(2, "0")}` };
}
