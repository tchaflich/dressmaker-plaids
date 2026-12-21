import { describe, test, expect } from "vitest";
import { parseRGB } from "./parseRGB";

describe("parseRGB", () => {
  test.each([
    { hex: "#000000", red: 0, green: 0, blue: 0 },
    { hex: "#ffffff", red: 255, green: 255, blue: 255 },
    { hex: "#ff0000", red: 255, green: 0, blue: 0 },
    { hex: "#00ff00", red: 0, green: 255, blue: 0 },
    { hex: "#0000ff", red: 0, green: 0, blue: 255 },
  ])(`$hex -> ($red, $green, $blue)`, ({ hex, red, green, blue }) => {
    expect(parseRGB(hex)).toEqual({ red, green, blue });
  });
  test("not case sensitive", () => {
    expect(parseRGB("#fFaAbB")).toEqual({
      red: 255,
      green: 170,
      blue: 187,
    });
  });
});
