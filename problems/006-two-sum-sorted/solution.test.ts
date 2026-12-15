import { describe, it, expect } from "vitest";
import { twoSumSorted } from "./solution";

describe("twoSumSorted", () => {
  it("finds the pair in the classic example", () => {
    expect(twoSumSorted([2, 7, 11, 15], 9)).toEqual([1, 2]);
  });
  it("finds a pair at both ends", () => {
    expect(twoSumSorted([1, 3, 4, 6, 10], 11)).toEqual([1, 5]);
  });
  it("works with negative numbers", () => {
    expect(twoSumSorted([-3, -1, 0, 2, 5], 4)).toEqual([2, 5]);
  });
  it("handles duplicate values", () => {
    expect(twoSumSorted([1, 3, 3, 8], 6)).toEqual([2, 3]);
  });
  it("works with only two numbers", () => {
    expect(twoSumSorted([-1, 0], -1)).toEqual([1, 2]);
  });
});