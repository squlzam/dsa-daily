import { describe, it, expect } from "vitest";
import { groupAnagrams } from "./solution";

// The order of groups and words doesn't matter, so we sort before comparing
function normalise(groups: string[][]): string[][] {
  return groups
    .map((g) => [...g].sort())
    .sort((a, b) => a.join(",").localeCompare(b.join(",")));
}

describe("groupAnagrams", () => {
  it("groups the classic example", () => {
    const result = groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]);
    expect(normalise(result)).toEqual(
      normalise([["eat", "tea", "ate"], ["tan", "nat"], ["bat"]])
    );
  });

  it("handles a single empty string", () => {
    expect(normalise(groupAnagrams([""]))).toEqual([[""]]);
  });

  it("handles a single word", () => {
    expect(normalise(groupAnagrams(["a"]))).toEqual([["a"]]);
  });

  it("keeps non anagrams apart", () => {
    expect(normalise(groupAnagrams(["abc", "def"]))).toEqual(
      normalise([["abc"], ["def"]])
    );
  });

  it("groups longer words", () => {
    const result = groupAnagrams(["listen", "silent", "enlist", "google"]);
    expect(normalise(result)).toEqual(
      normalise([["listen", "silent", "enlist"], ["google"]])
    );
  });
});