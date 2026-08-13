import { describe, expect, it } from "vitest";
import { sumEvenNumbers } from "../src/3-sum-even-numbers";

describe("sumEvenNumbers", () => {
  it("should sum all even numbers in a nested object", () => {
    const input = {
      a: 2,
      b: {
        c: 3,
        d: 4,
        e: {
          f: 6,
        },
      },
      g: 5,
    };

    expect(sumEvenNumbers(input)).toBe(12);
  });

  it("should return 0 when there are no even numbers", () => {
    const input = {
      a: 1,
      b: {
        c: 3,
        d: 5,
      },
    };

    expect(sumEvenNumbers(input)).toBe(0);
  });

  it("should handle an empty object", () => {
    expect(sumEvenNumbers({})).toBe(0);
  });

  it("should handle negative even numbers", () => {
    const input = {
      a: -2,
      b: {
        c: -4,
        d: 3,
      },
    };

    expect(sumEvenNumbers(input)).toBe(-6);
  });

  it("should ignore non-number values", () => {
    const input = {
      a: 2,
      b: "4",
      c: true,
      d: null,
      e: {
        f: 6,
      },
    };

    expect(sumEvenNumbers(input)).toBe(8);
  });
});
