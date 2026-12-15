import { describe, it, expect } from "vitest";
import { isPalindrome, isPalindromeO1 } from "./solution";

const cases: [string, boolean][] = [
  ["A man, a plan, a canal: Panama", true],
  ["race a car", false],
  [" ", true],
  ["Madam", true],
  ["0P", false],
  ["a", true],
  [".,", true],
];

describe.each([
  ["isPalindrome", isPalindrome],
  ["isPalindromeO1", isPalindromeO1],
])("%s", (_, fn) => {
  it.each(cases)("%j should be %s", (input, expected) => {
    expect(fn(input)).toBe(expected);
  });
});