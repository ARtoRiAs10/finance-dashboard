import { describe, expect, it } from "vitest";
import {
  calculatePercentageChange, convertAmountFromMilliunits, convertAmountToMilliunits,
  fillMissingDays, formatCurrency,
} from "@/lib/utils";

describe("money conversion (milliunits round-trip)", () => {
  it("converts dollars <-> milliunits", () => {
    expect(convertAmountToMilliunits(12.5)).toBe(12500);
    expect(convertAmountFromMilliunits(12500)).toBe(13); // rounds to whole units (existing behaviour)
    expect(convertAmountFromMilliunits(convertAmountToMilliunits(3))).toBe(3);
  });
  it("formats currency", () => {
    expect(formatCurrency(1234.5)).toContain("1,234.50");
  });
});

describe("calculatePercentageChange edge cases", () => {
  it("handles previous=0 both ways", () => {
    expect(calculatePercentageChange(0, 0)).toBe(0);
    expect(calculatePercentageChange(50, 0)).toBe(100);
  });
  it("computes normal change and negatives", () => {
    expect(calculatePercentageChange(110, 100)).toBeCloseTo(10);
    expect(calculatePercentageChange(90, 100)).toBeCloseTo(-10);
  });
});

describe("fillMissingDays", () => {
  it("returns [] for no active days (existing contract)", () => {
    expect(fillMissingDays([], new Date(2024, 0, 1), new Date(2024, 0, 3))).toEqual([]);
  });
  it("fills gaps with zeros between sparse days", () => {
    const days = [
      { date: new Date(2024, 0, 1), income: 100, expenses: 10 },
      { date: new Date(2024, 0, 3), income: 50, expenses: 5 },
    ];
    const filled = fillMissingDays(days, new Date(2024, 0, 1), new Date(2024, 0, 3));
    expect(filled).toHaveLength(3);
    expect(filled[1].income).toBe(0);
  });
});
