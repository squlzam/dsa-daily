import { describe, it, expect } from "vitest";
import { containsDuplicate } from "./solution";

describe("containsDuplicate", () => {
  it("returns true when a number appears twice", () => {
    expect(containsDuplicate([1, 2, 3, 1])).toBe(true);
  });

  it("returns false when all numbers are different", () => {
    expect(containsDuplicate([1, 2, 3, 4])).toBe(false);
  });

  it("returns true when many numbers repeat", () => {
    expect(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])).toBe(true);
  });

  it("returns false for an empty array", () => {
    expect(containsDuplicate([])).toBe(false);
  });

  it("returns false for a single number", () => {
    expect(containsDuplicate([7])).toBe(false);
  });

  it("works with negative numbers", () => {
    expect(containsDuplicate([-1, 5, -1])).toBe(true);
  });
});