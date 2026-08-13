import { describe, expect, it } from "vitest";
import { maxSubarraySum } from "../src/2-max-subarray-sum";

describe("maxSubarraySum", () => {
  it("should return the maximum sum of consecutive numbers", () => {
    expect(maxSubarraySum([1, 2, 5, 2, 8, 1, 5], 2)).toBe(10);
  });

  it("should work with a larger window size", () => {
    expect(maxSubarraySum([1, 2, 5, 2, 8, 1, 5], 4)).toBe(17);
  });

  it("should handle a window size of one", () => {
    expect(maxSubarraySum([4, 2, 8, 1], 1)).toBe(8);
  });

  it("should handle negative numbers", () => {
    expect(maxSubarraySum([-4, -2, -8, -1], 2)).toBe(-6);
  });

  it("should return null when window size is zero", () => {
    expect(maxSubarraySum([1, 2, 3], 0)).toBeNull();
  });

  it("should return null when window size is greater than array length", () => {
    expect(maxSubarraySum([1, 2, 3], 4)).toBeNull();
  });
});
