import { describe, test, expect } from "vitest";
import { tagMapToWeightsList } from "./tagMapToWeightsList";
import { StylesExtendedFabricTag, VanillaFabricTag } from "../fabricsReference";

describe("tagMapToweightsList", () => {
  test("empty map => empty list", () => {
    expect(tagMapToWeightsList({})).toEqual([]);
  });
  test("converts a tag map to a tag weight list", () => {
    expect(
      tagMapToWeightsList({
        [VanillaFabricTag.Casual]: 30,
        [VanillaFabricTag.Cute]: 10,
        [StylesExtendedFabricTag.Butch]: 100,
      }),
    ).toEqual([
      { tag: "Casual", weight: 30 },
      { tag: "Cute", weight: 10 },
      { tag: "stylesexpanded.Butch", weight: 100 },
    ]);
  });
});
