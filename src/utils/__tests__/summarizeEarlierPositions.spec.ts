import { describe, expect, it } from "vitest";

import type { WorkHistory } from "@/types/resume";

import { summarizeEarlierPositions } from "../summarizeEarlierPositions";

const item = (
  position: string,
  company: string,
  date: [string, string?],
): WorkHistory => ({ position, company, date, description: "" });

describe("summarizeEarlierPositions", () => {
  it("returns null for no items", () => {
    expect(summarizeEarlierPositions([])).toBeNull();
  });

  it("takes the latest position, unique companies and the year span", () => {
    expect(
      summarizeEarlierPositions([
        item("Frontend Developer", "ZEO Alliance", ["2016-08", "2020-02"]),
        item("Frontend Developer", "ARIO Industrial Inc", ["2013-04", "2016-07"]),
        item("Markup Developer", "GeeksForLess Inc", ["2011-11", "2013-04"]),
        item("Data Analyst", "GeeksForLess Inc", ["2011-04", "2011-10"]),
      ]),
    ).toEqual({
      position: "Frontend Developer",
      companies: ["ZEO Alliance", "ARIO Industrial Inc", "GeeksForLess Inc"],
      period: "2011-2020",
    });
  });

  it("uses a single year when the span is within one year", () => {
    expect(
      summarizeEarlierPositions([item("Intern", "Acme", ["2010-02", "2010-09"])])
        ?.period,
    ).toBe("2010");
  });

  it("handles an item without an end date", () => {
    expect(
      summarizeEarlierPositions([item("Engineer", "Acme", ["2018-01"])])?.period,
    ).toBe("2018");
  });
});
