import { describe, expect, it } from "vitest";
import { formatDate } from "@/lib/date";

describe("formatDate", () => {
  it("formats ISO dates with the default config pattern", () => {
    expect(formatDate("2026-02-01")).toBe("1 Feb, 2026");
  });
});
