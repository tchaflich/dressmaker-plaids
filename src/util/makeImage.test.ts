import { describe, test, expect, beforeAll } from "vitest";
import { generateBuffer, saveBufferToPng } from "./makeImage";
import { PlaidStripe } from "../plaids";
import { mkdirSync, rmdirSync, rmSync } from "node:fs";

describe("generateBuffer", () => {
  test("returns empty buffer if warp and weft both empty", () => {
    expect(generateBuffer([], [])).toEqual({
      buffer: new Uint8Array(0),
      width: 0,
      height: 0,
    });
  });
  test("returns 2px by 2px 3-channel buffer", () => {
    const warp = [{ size: 2, color: { code: "#ffffff" } }] as PlaidStripe[];
    const weft = [{ size: 2, color: { code: "#000000" } }] as PlaidStripe[];
    // white black
    // black white
    const buffer = new Uint8Array(12);
    buffer[0] = 255;
    buffer[1] = 255;
    buffer[2] = 255;
    buffer[3] = 0;
    buffer[4] = 0;
    buffer[5] = 0;
    buffer[6] = 0;
    buffer[7] = 0;
    buffer[8] = 0;
    buffer[9] = 255;
    buffer[10] = 255;
    buffer[11] = 255;

    expect(generateBuffer(warp, weft)).toEqual({ buffer, width: 2, height: 2 });
  });
});

// for visual inspection
// todo figure out if there's a good way to automatically test
describe("saveBufferToPng", () => {
  const testResultFolder = "__saveBufferToPng__";
  beforeAll(() => {
    try {
      rmSync(testResultFolder, { recursive: true, force: true });
    } catch (e) {
      console.log(e);
    }
    mkdirSync(testResultFolder);
  });
  test("saves extra simple test buffer", () => {
    const buffer = Uint8Array.from([
      255, 255, 255, 0, 0, 0, 0, 0, 0, 255, 255, 255,
    ]);
    const width = 2;
    const height = 2;
    const scale = 1;
    const filename = `${testResultFolder}/black-white-checker-2-2.png`;

    saveBufferToPng({ buffer, width, height, scale, filename });
  });
  test("handles colors", () => {
    const buffer = Uint8Array.from([
      255, 255, 255, 255, 255, 0, 255, 0, 255, 0, 255, 255, 255, 0, 0, 0, 255,
      0, 0, 0, 255, 0, 0, 0,
    ]);
    const width = 4;
    const height = 2;
    const scale = 1;
    const filename = `${testResultFolder}/simple-color-test.png`;

    saveBufferToPng({ buffer, width, height, scale, filename });
  });
  test("scaling up works", () => {
    const buffer = Uint8Array.from([
      255, 255, 255, 255, 255, 0, 255, 0, 255, 0, 255, 255, 255, 0, 0, 0, 255,
      0, 0, 0, 255, 0, 0, 0,
    ]);
    const width = 4;
    const height = 2;
    const scale = 20;
    const filename = `${testResultFolder}/simple-color-test-20x.png`;

    saveBufferToPng({ buffer, width, height, scale, filename });
  });
});
