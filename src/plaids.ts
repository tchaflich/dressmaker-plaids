import {
  Color,
  Cream,
  Evergreen,
  Pomegranate,
  Shadow,
  Sunflower,
} from "./colors";
import {
  StylesExpandedFabricTag,
  VanillaColorTag,
  VanillaFabricTag,
} from "./fabricsReference";

export type PlaidStripe = {
  size: number;
  color: Color;
};

type Plaid = {
  name: string;
  warp: Array<PlaidStripe>; // longways (left-right on the roll)
  weft: Array<PlaidStripe>; // shortways (top-bottom on the roll)
  colors: VanillaColorTag[]; // "main" colors - don't include tiny stripes
  vanillaTags?: Partial<Record<VanillaFabricTag, number>>;
  stylesExpandedTags?: Partial<Record<StylesExpandedFabricTag, number>>;
  unlockLevel?: number;
};

export const BuffaloCheck: Plaid = {
  name: "Buffalo Check",
  colors: [VanillaColorTag.Black, VanillaColorTag.Red],
  warp: [
    { size: 24, color: Pomegranate },
    { size: 24, color: Shadow },
  ],
  weft: [
    { size: 24, color: Pomegranate },
    { size: 24, color: Shadow },
  ],
  vanillaTags: {},
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Butch]: 80,
  },
  unlockLevel: 3,
};

export const WinterTartan: Plaid = {
  name: "Winter Tartan",
  colors: [VanillaColorTag.Green, VanillaColorTag.Red],
  warp: [
    { size: 12, color: Evergreen },
    { size: 1, color: Cream },
    { size: 12, color: Pomegranate },
    { size: 1, color: Sunflower },
  ],
  weft: [
    { size: 8, color: Pomegranate },
    { size: 2, color: Cream },
    { size: 2, color: Pomegranate },
    { size: 2, color: Cream },
    { size: 8, color: Evergreen },
    { size: 2, color: Cream },
    { size: 2, color: Sunflower },
    { size: 4, color: Evergreen },
    { size: 2, color: Cream },
  ],
  vanillaTags: {
    [VanillaFabricTag.Eclectic]: 10,
    [VanillaFabricTag.Elaborate]: 25,
  },
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Winter]: 80,
  },
  unlockLevel: 4,
};
