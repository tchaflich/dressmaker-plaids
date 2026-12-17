import { describe, test, expect } from "vitest";
import { tagMapToWeightsList } from "./tagMapToWeightsList";
import { StylesExpandedFabricTag, VanillaFabricTag } from "../fabricsReference";

describe("tagMapToweightsList", () => {
  test("empty map => empty list", () => {
    expect(tagMapToWeightsList({})).toEqual([]);
  });
  test("converts a tag map to a tag weight list", () => {
    expect(
      tagMapToWeightsList({
        [VanillaFabricTag.Casual]: 30,
        [VanillaFabricTag.Cute]: 10,
        [StylesExpandedFabricTag.Butch]: 100,
      }),
    ).toEqual([
      { tag: "Casual", weight: 30 },
      { tag: "Cute", weight: 10 },
      { tag: "stylesexpanded.Butch", weight: 100 },
    ]);
  });
  test("returns tags sorted: vanilla alphabetical, styles expanded alphabetical", () => {
    expect(
      tagMapToWeightsList({
        [VanillaFabricTag.Uncomfortable]: 1,
        [VanillaFabricTag.Casual]: 1,
        [VanillaFabricTag.Cute]: 1,
        [StylesExpandedFabricTag.Butch]: 1,
        [VanillaFabricTag.Cool]: 1,
        [StylesExpandedFabricTag.Futuristic]: 1,
        [StylesExpandedFabricTag.Autumn]: 1,
      }),
    ).toEqual([
      { tag: "Casual", weight: 1 },
      { tag: "Cool", weight: 1 },
      { tag: "Cute", weight: 1 },
      { tag: "Uncomfortable", weight: 1 },
      { tag: "stylesexpanded.Autumn", weight: 1 },
      { tag: "stylesexpanded.Butch", weight: 1 },
      { tag: "stylesexpanded.Futuristic", weight: 1 },
    ]);
  });
  test("if weight is 0, omits tag", () => {
    expect(
      tagMapToWeightsList({
        [VanillaFabricTag.Casual]: 0,
        [VanillaFabricTag.Cute]: 10,
        [StylesExpandedFabricTag.Butch]: 100,
      }),
    ).toEqual([
      { tag: "Cute", weight: 10 },
      { tag: "stylesexpanded.Butch", weight: 100 },
    ]);
  });
  test("if weight is negative, keeps tag?? figure this out tbh", () => {
    expect(
      tagMapToWeightsList({
        [VanillaFabricTag.Casual]: -10,
        [VanillaFabricTag.Cute]: 10,
        [StylesExpandedFabricTag.Butch]: 100,
      }),
    ).toEqual([
      { tag: "Casual", weight: -10 },
      { tag: "Cute", weight: 10 },
      { tag: "stylesexpanded.Butch", weight: 100 },
    ]);
  });
});
