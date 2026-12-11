import { describe, it, expect } from "vitest";
import { twoSum,twoSumFast } from "./solution";

describe("twoSum", () => {
  it("finds the pair at the start", () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });
  it("finds the pair later in the array", () => {
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
  });
  it("handles duplicate values", () => {
    expect(twoSum([3, 3], 6)).toEqual([0, 1]);
  });
});
describe("twoSumFast", () => {
  it("finds the pair at the start", () => {
    expect(twoSumFast([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });
  it("finds the pair later in the array", () => {
    expect(twoSumFast([3, 2, 4], 6)).toEqual([1, 2]);
  });
  it("handles duplicate values", () => {
    expect(twoSumFast([3, 3], 6)).toEqual([0, 1]);
  });
});