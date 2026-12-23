import { describe, expect, test } from "vitest";
import { isWarpTabby, isWarpTwill2_2, isWarpTwill2_1 } from "./patternWeave";

describe("isWarp functions", () => {
  describe("isWarpTabby", () => {
    test.each([
      { x: 0, y: 0, expected: true },
      { x: 0, y: 1, expected: false },
      { x: 0, y: 2, expected: true },
      { x: 0, y: 3, expected: false },

      { x: 1, y: 0, expected: false },
      { x: 1, y: 1, expected: true },

      { x: 2, y: 0, expected: true },
      { x: 2, y: 1, expected: false },
    ])(`warp is $expected at ($x, $y)`, ({ x, y, expected }) => {
      expect(isWarpTabby({ x, y })).toBe(expected);
    });
  });
  describe("isWarpTwillSingle", () => {
    test.each([
      { x: 0, y: 0, expected: true },
      { x: 0, y: 1, expected: false },
      { x: 0, y: 2, expected: false },
      { x: 0, y: 3, expected: true },
      { x: 0, y: 4, expected: false },
      { x: 0, y: 5, expected: false },
      { x: 0, y: 6, expected: true },

      { x: 1, y: 0, expected: false },
      { x: 1, y: 1, expected: false },
      { x: 1, y: 2, expected: true },
      { x: 1, y: 3, expected: false },
      { x: 1, y: 4, expected: false },
      { x: 1, y: 5, expected: true },
      { x: 1, y: 6, expected: false },

      { x: 2, y: 0, expected: false },
      { x: 2, y: 1, expected: true },
      { x: 2, y: 2, expected: false },
      { x: 2, y: 3, expected: false },
      { x: 2, y: 4, expected: true },
      { x: 2, y: 5, expected: false },
      { x: 2, y: 6, expected: false },

      { x: 3, y: 0, expected: true },
      { x: 3, y: 1, expected: false },
      { x: 3, y: 2, expected: false },
      { x: 3, y: 3, expected: true },
      { x: 3, y: 4, expected: false },
      { x: 3, y: 5, expected: false },
      { x: 3, y: 6, expected: true },
    ])(`warp is $expected at ($x, $y)`, ({ x, y, expected }) => {
      expect(isWarpTwill2_1({ x, y })).toBe(expected);
    });
  });
  describe("isWarpTwillDouble", () => {
    test.each([
      { x: 0, y: 0, expected: true },
      { x: 0, y: 1, expected: true },
      { x: 0, y: 2, expected: false },
      { x: 0, y: 3, expected: false },
      { x: 0, y: 4, expected: true },
      { x: 0, y: 5, expected: true },
      { x: 0, y: 6, expected: false },
      { x: 0, y: 7, expected: false },

      { x: 1, y: 0, expected: true },
      { x: 1, y: 1, expected: false },
      { x: 1, y: 2, expected: false },
      { x: 1, y: 3, expected: true },
      { x: 1, y: 4, expected: true },
      { x: 1, y: 5, expected: false },
      { x: 1, y: 6, expected: false },
      { x: 1, y: 7, expected: true },

      { x: 2, y: 0, expected: false },
      { x: 2, y: 1, expected: false },
      { x: 2, y: 2, expected: true },
      { x: 2, y: 3, expected: true },
      { x: 2, y: 4, expected: false },
      { x: 2, y: 5, expected: false },
      { x: 2, y: 6, expected: true },
      { x: 2, y: 7, expected: true },

      { x: 3, y: 0, expected: false },
      { x: 3, y: 1, expected: true },
      { x: 3, y: 2, expected: true },
      { x: 3, y: 3, expected: false },
      { x: 3, y: 4, expected: false },
      { x: 3, y: 5, expected: true },
      { x: 3, y: 6, expected: true },
      { x: 3, y: 7, expected: false },

      { x: 4, y: 0, expected: true },
      { x: 4, y: 1, expected: true },
      { x: 4, y: 2, expected: false },
      { x: 4, y: 3, expected: false },
      { x: 4, y: 4, expected: true },
      { x: 4, y: 5, expected: true },
      { x: 4, y: 6, expected: false },
      { x: 4, y: 7, expected: false },

      { x: 5, y: 0, expected: true },
      { x: 5, y: 1, expected: false },
      { x: 5, y: 2, expected: false },
      { x: 5, y: 3, expected: true },
      { x: 5, y: 4, expected: true },
      { x: 5, y: 5, expected: false },
      { x: 5, y: 6, expected: false },
      { x: 5, y: 7, expected: true },
    ])(`warp is $expected at ($x, $y)`, ({ x, y, expected }) => {
      expect(isWarpTwill2_2({ x, y })).toBe(expected);
    });
  });
});

// todo: visual representations
