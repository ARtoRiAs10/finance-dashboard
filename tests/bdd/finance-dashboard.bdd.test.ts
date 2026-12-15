import { describe, expect, it } from "vitest";
import { calculatePercentageChange, convertAmountFromMilliunits, convertAmountToMilliunits } from "@/lib/utils";
// Mirrors tests/bdd/finance-dashboard.feature.
describe("BDD: finance dashboard money math", () => {
  it("scenario: milliunits round-trip preserves whole dollars", () => {
    expect(convertAmountFromMilliunits(convertAmountToMilliunits(3))).toBe(3);
  });
  it("scenario: percentage change from zero baseline is 100", () => {
    expect(calculatePercentageChange(50, 0)).toBe(100);
  });
});
