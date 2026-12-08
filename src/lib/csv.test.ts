import { describe, expect, it } from "vitest";
import { toCsv } from "./csv";

const BOM = "\uFEFF";

describe("toCsv", () => {
  it("joins cells with semicolons and rows with CRLF, prefixed by a BOM", () => {
    expect(toCsv([["a", "b"], ["c", "d"]])).toBe(`${BOM}a;b\r\nc;d\r\n`);
  });

  it("quotes cells containing the delimiter, quotes or line breaks", () => {
    expect(toCsv([['Clínica "Centro"; sala 2']])).toBe(`${BOM}"Clínica ""Centro""; sala 2"\r\n`);
  });

  it.each(["=HYPERLINK(\"x\")", "+1", "-1+1", "@SUM(A1)"])("neutralizes formula injection in %s", (cell) => {
    expect(toCsv([[cell]]).slice(BOM.length)).toMatch(/^"?'/);
  });
});
