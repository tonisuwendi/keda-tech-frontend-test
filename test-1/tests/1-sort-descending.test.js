import { describe, expect, it } from "vitest";
import { sortDescending } from "../src/1-sort-descending";

describe("sortDescending", () => {
  it("should sort numbers from largest to smallest", () => {
    expect(sortDescending([3, 1, 5, 2, 4])).toEqual([5, 4, 3, 2, 1]);
  });

  it("should handle an empty array", () => {
    expect(sortDescending([])).toEqual([]);
  });

  it("should handle a single value", () => {
    expect(sortDescending([42])).toEqual([42]);
  });

  it("should handle negative numbers", () => {
    expect(sortDescending([-1, -3, -2, 4, 2])).toEqual([4, 2, -1, -2, -3]);
  });
});
