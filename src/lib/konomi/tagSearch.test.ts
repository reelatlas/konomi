import { describe, expect, it } from "vitest";
import { bestScore, filterByQuery, matchScore, normalizeQuery } from "./tagSearch";
import type { TagInfo } from "./types";

// The score ladder is the file's own contract (tagSearch.ts, top comment):
// 3 exact, 2 word-prefix, 1 substring, 0 none. The examples are the ones
// that comment gives.
const tag = (name: string): TagInfo => ({ id: `t:${name}`, name, category: null, seriesCount: 1, avgRank: null, isGenre: false });

describe("normalizeQuery", () => {
  it("trims and lowercases", () => {
    expect(normalizeQuery("  Denis V ")).toBe("denis v");
    expect(normalizeQuery("   ")).toBe("");
  });
});

describe("matchScore", () => {
  it("scores an empty query as no match", () => {
    expect(matchScore("batman", "")).toBe(0);
  });
  it("scores exact above word-prefix above substring", () => {
    expect(matchScore("man", "man")).toBe(3);
    expect(matchScore("man on fire", "man")).toBe(2);
    expect(matchScore("denis villeneuve", "vil")).toBe(2);
    expect(matchScore("mank", "man")).toBe(2); // the tag's first word starts with the query
    expect(matchScore("batman", "man")).toBe(1);
    expect(matchScore("drama", "xyz")).toBe(0);
  });
  it("treats any non-alphanumeric character as a word boundary", () => {
    expect(matchScore("spider-man", "man")).toBe(2);
    expect(matchScore("louis c.k.", "k")).toBe(2);
  });
  it("lowercases the tag name, so a cased name still matches a normalized query", () => {
    expect(matchScore("Batman", "batman")).toBe(3);
    expect(matchScore("Man On Fire", "on")).toBe(2);
  });
});

describe("filterByQuery", () => {
  const pool = [tag("batman"), tag("man on fire"), tag("drama")];
  it("returns the same list for an empty query", () => {
    expect(filterByQuery(pool, "")).toBe(pool);
  });
  it("keeps every tag that matches at any score, in order", () => {
    expect(filterByQuery(pool, "man").map((t) => t.name)).toEqual(["batman", "man on fire"]);
    expect(filterByQuery(pool, "zzz")).toEqual([]);
  });
});

describe("bestScore", () => {
  it("is the highest score in the list, and 0 when nothing matches", () => {
    expect(bestScore([tag("batman"), tag("man on fire")], "man")).toBe(2);
    expect(bestScore([tag("batman"), tag("man")], "man")).toBe(3);
    expect(bestScore([tag("batman")], "man")).toBe(1);
    expect(bestScore([tag("drama")], "man")).toBe(0);
    expect(bestScore([], "man")).toBe(0);
  });
});
