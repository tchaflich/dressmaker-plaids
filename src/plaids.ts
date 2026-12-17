import {
  Color,
  Cream,
  Evergreen,
  Pomegranate,
  Shadow,
  Sunflower,
} from "./colors";
import { StylesExtendedFabricTag, VanillaFabricTag } from "./fabricsReference";

type PlaidStripe = {
  size: number;
  color: Color;
};

type Plaid = {
  name: string;
  warp: Array<PlaidStripe>; // longways (left-right on the roll)
  weft: Array<PlaidStripe>; // shortways (top-bottom on the roll)
  vanillaTags?: Partial<Record<VanillaFabricTag, number>>;
  stylesExtendedTags?: Partial<Record<StylesExtendedFabricTag, number>>;
  unlockLevel?: number;
};

export const BuffaloCheck: Plaid = {
  name: "Buffalo Check",
  warp: [
    { size: 24, color: Pomegranate },
    { size: 24, color: Shadow },
  ],
  weft: [
    { size: 24, color: Pomegranate },
    { size: 24, color: Shadow },
  ],
  vanillaTags: {
    [VanillaFabricTag.Workwear]: 80,
    [VanillaFabricTag.Simple]: 65,
  },
  stylesExtendedTags: {
    [StylesExtendedFabricTag.Butch]: 50,
    [StylesExtendedFabricTag.Western]: 10,
    [StylesExtendedFabricTag.Geometric]: 80,
  },
  unlockLevel: 3,
};

export const WinterTartan: Plaid = {
  name: "Winter Tartan",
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
    // todo
  },
  stylesExtendedTags: {
    [StylesExtendedFabricTag.Winter]: 80,
  },
  unlockLevel: 4,
};
