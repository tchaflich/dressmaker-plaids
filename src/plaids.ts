import {
  AbyssalBlue,
  Cobalt,
  Color,
  Cream,
  Pomegranate,
  Shadow,
  Sunflower,
  Terrestrial,
  YoungPine,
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
  scale: number;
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
  unlockLevel: 2,
  scale: 20,
};

export const SunflowerCreamCheck: Plaid = {
  name: "Sunflower Plaid",
  colors: [VanillaColorTag.Yellow],
  warp: [
    { size: 24, color: Cream },
    { size: 4, color: Sunflower },
    { size: 4, color: Cream },
    { size: 4, color: Sunflower },
    { size: 4, color: Cream },
    { size: 4, color: Sunflower },
  ],
  weft: [
    { size: 24, color: Cream },
    { size: 4, color: Sunflower },
    { size: 4, color: Cream },
    { size: 4, color: Sunflower },
    { size: 4, color: Cream },
    { size: 4, color: Sunflower },
  ],
  unlockLevel: 1,
  scale: 23,
};

// half sett: B/24 K4 B4 K4 B4 K20 G24 K6 G24 K20 B22 K4 B/4
export const BlackWatchTartan: Plaid = {
  name: "Black Watch Tartan",
  colors: [VanillaColorTag.Green, VanillaColorTag.Blue],
  warp: [
    { size: 24, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 24, color: Shadow },
    { size: 24, color: YoungPine },
    { size: 6, color: Shadow },
    { size: 24, color: YoungPine },
    { size: 20, color: Shadow },
    { size: 22, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 22, color: AbyssalBlue },
    { size: 20, color: Shadow },
    { size: 24, color: YoungPine },
    { size: 6, color: Shadow },
    { size: 24, color: YoungPine },
    { size: 24, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: Shadow },
  ],
  weft: [
    { size: 24, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 24, color: Shadow },
    { size: 24, color: YoungPine },
    { size: 6, color: Shadow },
    { size: 24, color: YoungPine },
    { size: 20, color: Shadow },
    { size: 22, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 22, color: AbyssalBlue },
    { size: 20, color: Shadow },
    { size: 24, color: YoungPine },
    { size: 6, color: Shadow },
    { size: 24, color: YoungPine },
    { size: 24, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: Shadow },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: Shadow },
  ],
  scale: 3,
};

// K/10 G64 B64 R6 B6 Y/6
export const CarmichaelTartan: Plaid = {
  name: "Carmichael Tartan",
  colors: [],
  warp: [
    { size: 10, color: Shadow },
    { size: 64, color: Terrestrial },
    { size: 64, color: Cobalt },
    { size: 6, color: Pomegranate },
    { size: 6, color: Cobalt },
    { size: 6, color: Sunflower },
    { size: 6, color: Cobalt },
    { size: 6, color: Pomegranate },
    { size: 64, color: Cobalt },
    { size: 64, color: Terrestrial },
  ],
  weft: [
    { size: 10, color: Shadow },
    { size: 64, color: Terrestrial },
    { size: 64, color: Cobalt },
    { size: 6, color: Pomegranate },
    { size: 6, color: Cobalt },
    { size: 6, color: Sunflower },
    { size: 6, color: Cobalt },
    { size: 6, color: Pomegranate },
    { size: 64, color: Cobalt },
    { size: 64, color: Terrestrial },
  ],
  scale: 6,
};
