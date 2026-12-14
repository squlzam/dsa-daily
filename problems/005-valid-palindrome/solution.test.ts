import { describe, it, expect } from "vitest";
import { isPalindrome } from "./solution";

describe("isPalindrome", () => {
  it("handles the classic sentence", () => {
    expect(isPalindrome("A man, a plan, a canal: Panama")).toBe(true);
  });
  it("returns false for a non palindrome", () => {
    expect(isPalindrome("race a car")).toBe(false);
  });
  it("treats a string of only spaces as a palindrome", () => {
    expect(isPalindrome(" ")).toBe(true);
  });
  it("ignores upper and lower case", () => {
    expect(isPalindrome("Madam")).toBe(true);
  });
  it("counts numbers as characters", () => {
    expect(isPalindrome("0P")).toBe(false);
  });
  it("works for a single character", () => {
    expect(isPalindrome("a")).toBe(true);
  });
});