import { describe, expect, it } from "vitest";
import { currentMonth, parseMonth } from "./month";

describe("parseMonth", () => {
  it("parses YYYY-MM", () => {
    expect(parseMonth("2026-11")).toEqual({ year: 2026, month: 11, key: "2026-11" });
  });

  it.each([null, undefined, "", "2026-13", "2026-1", "11-2026", "2026-11-01"])(
    "rejects %s",
    (value) => {
      expect(parseMonth(value)).toBeNull();
    },
  );
});

describe("currentMonth", () => {
  it("formats the key with a leading zero", () => {
    expect(currentMonth(new Date(2026, 2, 15)).key).toBe("2026-03");
  });
});
