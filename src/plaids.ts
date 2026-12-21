import {
  AbyssalBlue,
  Cobalt,
  Color,
  Cream,
  Oxblood,
  Pomegranate,
  Pumpkin,
  RainyDay,
  RootBeer,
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

export type Plaid = {
  name: string;
  warp: Array<PlaidStripe>; // longways (left-right on the roll)
  weft: Array<PlaidStripe>; // shortways (top-bottom on the roll)
  colors: VanillaColorTag[]; // "main" colors - don't include tiny stripes
  vanillaTags?: Partial<Record<VanillaFabricTag, number>>;
  stylesExpandedTags?: Partial<Record<StylesExpandedFabricTag, number>>;
  unlockLevel: number; // [0-50]
  scale: number; // small number = bigger scale
};

// originally a scottish pattern, but got lumberjack'd into popularity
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
    [StylesExpandedFabricTag.Western]: 80,
  },
  unlockLevel: 1,
  scale: 20,
};

// originally highland military/police but now open
// B/24 K4 B4 K4 B4 K20 G24 K6 G24 K20 B22 K4 B/4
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
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Butch]: 50,
  },
  scale: 3,
  unlockLevel: 10,
};

// clan tartan (Carmichael)
// K/10 G64 B64 R6 B6 Y/6
export const CarmichaelTartan: Plaid = {
  name: "Carmichael Tartan",
  colors: [VanillaColorTag.Green, VanillaColorTag.Blue],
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
  unlockLevel: 3,
};

// original pattern
// wanted something that looked like pumpkin spice lattes feel
export const AutumnCheck: Plaid = {
  name: "Autumn Check",
  colors: [VanillaColorTag.Brown],
  warp: [
    { size: 24, color: RootBeer },
    { size: 24, color: Cream },
    { size: 24, color: Pumpkin },
    { size: 24, color: Cream },
  ],
  weft: [
    { size: 24, color: RootBeer },
    { size: 24, color: Cream },
    { size: 24, color: Pumpkin },
    { size: 24, color: Cream },
  ],
  scale: 16,
  unlockLevel: 8,
  vanillaTags: {
    [VanillaFabricTag.Cute]: 50,
    [VanillaFabricTag.Playful]: 50,
  },
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Autumn]: 80,
  },
};

// clan tartan (Lindsay) though frequently worn as open
// DG40 DB4 DG4 DB4 DG4 DB16 DR48 DB4 DR6
export const LindsayTartan: Plaid = {
  name: "Lindsay Tartan",
  warp: [
    { size: 40, color: YoungPine },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: YoungPine },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: YoungPine },
    { size: 16, color: AbyssalBlue },
    { size: 48, color: Oxblood },
    { size: 4, color: AbyssalBlue },
    { size: 6, color: Oxblood },
    { size: 4, color: AbyssalBlue },
    { size: 48, color: Oxblood },
    { size: 16, color: AbyssalBlue },
    { size: 4, color: YoungPine },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: YoungPine },
    { size: 4, color: AbyssalBlue },
  ],
  weft: [
    { size: 40, color: YoungPine },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: YoungPine },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: YoungPine },
    { size: 16, color: AbyssalBlue },
    { size: 48, color: Oxblood },
    { size: 4, color: AbyssalBlue },
    { size: 6, color: Oxblood },
    { size: 4, color: AbyssalBlue },
    { size: 48, color: Oxblood },
    { size: 16, color: AbyssalBlue },
    { size: 4, color: YoungPine },
    { size: 4, color: AbyssalBlue },
    { size: 4, color: YoungPine },
    { size: 4, color: AbyssalBlue },
  ],
  colors: [VanillaColorTag.Green, VanillaColorTag.Red],
  scale: 8,
  unlockLevel: 14,
};

// fashion tartan, mostly worn by dancers
// reconstructed from google images, the sett is restricted
export const AngleBlue: Plaid = {
  name: "Angle Blue Tartan",
  warp: [
    { size: 6, color: Cream },
    { size: 6, color: RainyDay },
    { size: 6, color: Cream },
    { size: 6, color: RainyDay },
    { size: 6, color: Cream },
    { size: 16, color: RainyDay },
    { size: 30, color: Shadow },
    { size: 56, color: RainyDay },
    { size: 6, color: Cream },
    { size: 56, color: RainyDay },
    { size: 30, color: Shadow },
    { size: 16, color: RainyDay },
  ],
  weft: [
    { size: 6, color: Cream },
    { size: 6, color: RainyDay },
    { size: 6, color: Cream },
    { size: 6, color: RainyDay },
    { size: 6, color: Cream },
    { size: 16, color: RainyDay },
    { size: 30, color: Shadow },
    { size: 56, color: RainyDay },
    { size: 6, color: Cream },
    { size: 56, color: RainyDay },
    { size: 30, color: Shadow },
    { size: 16, color: RainyDay },
  ],
  colors: [VanillaColorTag.Blue],
  vanillaTags: {
    [VanillaFabricTag.Playful]: 25,
    [VanillaFabricTag.Daywear]: 50,
  },
  scale: 10,
  unlockLevel: 18,
};

// original pattern
export const SpringTattersall: Plaid = {
  name: "Spring Tattersall",
  warp: [
    { size: 4, color: YoungPine },
    { size: 26, color: Cream },
    { size: 4, color: Terrestrial },
    { size: 26, color: Cream },
  ],
  weft: [
    { size: 4, color: YoungPine },
    { size: 26, color: Cream },
    { size: 4, color: Terrestrial },
    { size: 26, color: Cream },
  ],
  colors: [VanillaColorTag.White, VanillaColorTag.Green],
  unlockLevel: 2,
  scale: 12,
};
