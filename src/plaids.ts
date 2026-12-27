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
  SeaFoam,
  CarnationPink,
  Sunflower,
  Terrestrial,
  YoungPine,
  DustyViolet,
  Oatmeal,
} from "./colors";
import {
  StylesExpandedFabricTag,
  VanillaColorTag,
  VanillaFabricTag,
  VanillaFabricType,
} from "./fabricsReference";
import { PostProcessing } from "./util/makeImage";

export enum WeavePattern {
  Tabby = "tabby",
  Twill2_1 = "twill-2-1",
  Twill2_2 = "twill-2-2",
}

export type PlaidStripe = {
  size: number;
  color: Color;
};

export type Plaid = {
  name: string;
  unlockLevel: number; // [0-50]
  scale: number; // small number = bigger scale
  colors: VanillaColorTag[]; // "main" colors - don't include tiny stripes, aim for 1, max 3
  vanillaTags?: Partial<Record<VanillaFabricTag, number>>;
  stylesExpandedTags?: Partial<Record<StylesExpandedFabricTag, number>>;
  warp: Array<PlaidStripe>; // longways (left-right on the roll)
  weavePattern?: WeavePattern;
  fabrics: VanillaFabricType[];
  postProcessing?: Partial<PostProcessing>;
} & (
  | {
      weft: Array<PlaidStripe>; // shortways (top-bottom on the roll)
      weftSameAsWarp?: false;
    }
  | {
      weft?: undefined;
      weftSameAsWarp: true;
    }
);

// originally a scottish pattern, but got lumberjack'd into popularity
// also shows up independently throughout history due to red's popularity as natural dye
export const BuffaloCheck: Plaid = {
  name: "Buffalo Check",
  colors: [VanillaColorTag.Black, VanillaColorTag.Red],
  warp: [
    { size: 24, color: Pomegranate },
    { size: 24, color: Shadow },
  ],
  weftSameAsWarp: true,
  vanillaTags: {
    [VanillaFabricTag.Workwear]: 80,
    [VanillaFabricTag.Simple]: 10,
  },
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Butch]: 80,
    [StylesExpandedFabricTag.Western]: 80,
  },
  unlockLevel: 1,
  scale: 20,
  fabrics: [VanillaFabricType.Cotton],
  postProcessing: {
    blurStrength: 10,
  },
};

// originally highland military, but now open/unrestricted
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
  weftSameAsWarp: true,
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Butch]: 50,
  },
  vanillaTags: {
    [VanillaFabricTag.Elaborate]: 25,
  },
  scale: 3,
  unlockLevel: 10,
  weavePattern: WeavePattern.Twill2_2,
  fabrics: [VanillaFabricType.Wool],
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
  weftSameAsWarp: true,
  scale: 6,
  unlockLevel: 3,
  weavePattern: WeavePattern.Twill2_2,
  fabrics: [VanillaFabricType.Wool],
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
  weftSameAsWarp: true,
  scale: 16,
  unlockLevel: 8,
  vanillaTags: {
    [VanillaFabricTag.Cute]: 50,
    [VanillaFabricTag.Playful]: 50,
  },
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Autumn]: 80,
  },
  fabrics: [VanillaFabricType.Cotton],
  postProcessing: {
    blurStrength: 10,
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
  weftSameAsWarp: true,
  colors: [VanillaColorTag.Green, VanillaColorTag.Red],
  scale: 8,
  unlockLevel: 14,
  vanillaTags: {
    [VanillaFabricTag.Professional]: 25,
    [VanillaFabricTag.Elegant]: 10,
    [VanillaFabricTag.Elaborate]: 25,
  },
  weavePattern: WeavePattern.Twill2_2,
  fabrics: [VanillaFabricType.Wool],
};

// fashion tartan, mostly worn by dancers
// reconstructed from google images, the sett is restricted
export const AngleBlueTartan: Plaid = {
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
  weftSameAsWarp: true,
  colors: [VanillaColorTag.Blue],
  vanillaTags: {
    [VanillaFabricTag.Playful]: 25,
    [VanillaFabricTag.Daywear]: 50,
    [VanillaFabricTag.Elegant]: 10,
  },
  scale: 10,
  unlockLevel: 18,
  weavePattern: WeavePattern.Twill2_2,
  fabrics: [VanillaFabricType.Wool],
};

// original pattern
// wanted a tattersall and something spring-ish
export const SpringTattersall: Plaid = {
  name: "Spring Tattersall",
  warp: [
    { size: 4, color: YoungPine },
    { size: 26, color: Cream },
    { size: 4, color: Terrestrial },
    { size: 26, color: Cream },
  ],
  weftSameAsWarp: true,
  colors: [VanillaColorTag.White, VanillaColorTag.Green],
  unlockLevel: 2,
  scale: 12,
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Spring]: 80,
  },
  vanillaTags: {
    [VanillaFabricTag.Professional]: 10,
  },
  weavePattern: WeavePattern.Twill2_2,
  fabrics: [VanillaFabricType.Cotton],
};

export const HollyTattersall: Plaid = {
  name: "Holly Tattersall",
  warp: [
    { size: 4, color: Terrestrial },
    { size: 26, color: Cream },
    { size: 4, color: Pomegranate },
    { size: 26, color: Cream },
  ],
  weftSameAsWarp: true,
  colors: [VanillaColorTag.White],
  unlockLevel: 4,
  scale: 12,
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Winter]: 25,
  },
  weavePattern: WeavePattern.Twill2_2,
  fabrics: [VanillaFabricType.Wool],
};

// madras has no fixed pattern, it's all semi-random
// this one was made with the madras-maker script I wrote
// I reran it until I got something I liked
export const MarketMadras: Plaid = {
  name: "Market Madras",
  warp: [
    { size: 10, color: Cobalt },
    { size: 8, color: Cream },
    { size: 22, color: Oxblood },
    { size: 6, color: Cobalt },
    { size: 10, color: RootBeer },
    { size: 4, color: Cobalt },
    { size: 2, color: Oxblood },
    { size: 10, color: Terrestrial },
    { size: 14, color: Oxblood },
    { size: 12, color: RainyDay },
    { size: 2, color: Oxblood },
    { size: 6, color: Pomegranate },
    { size: 8, color: Sunflower },
    { size: 20, color: RainyDay },
    { size: 22, color: RootBeer },
    { size: 8, color: Oxblood },
    { size: 10, color: RootBeer },
    { size: 10, color: Pumpkin },
    { size: 18, color: Cobalt },
    { size: 10, color: Sunflower },
    { size: 14, color: RootBeer },
    { size: 20, color: Cobalt },
    { size: 8, color: Pumpkin },
    { size: 16, color: Cream },
    { size: 4, color: Cobalt },
    { size: 2, color: Oxblood },
    { size: 14, color: Sunflower },
    { size: 12, color: Pomegranate },
    { size: 2, color: Pomegranate },
  ],
  weft: [
    { size: 16, color: Cobalt },
    { size: 6, color: Sunflower },
    { size: 10, color: Pumpkin },
    { size: 16, color: Cream },
    { size: 12, color: Sunflower },
    { size: 8, color: Cream },
    { size: 18, color: Pumpkin },
    { size: 12, color: Oxblood },
    { size: 10, color: Cream },
    { size: 14, color: Sunflower },
    { size: 8, color: RainyDay },
    { size: 6, color: Oxblood },
    { size: 8, color: Sunflower },
    { size: 22, color: Terrestrial },
    { size: 16, color: Pomegranate },
    { size: 8, color: Cobalt },
    { size: 10, color: Pomegranate },
    { size: 18, color: Cobalt },
    { size: 22, color: Terrestrial },
    { size: 4, color: Oxblood },
    { size: 2, color: RootBeer },
    { size: 10, color: Sunflower },
    { size: 6, color: Pumpkin },
    { size: 4, color: Pomegranate },
    { size: 6, color: Cream },
    { size: 6, color: Sunflower },
    { size: 12, color: Pomegranate },
    { size: 4, color: RootBeer },
    { size: 10, color: Terrestrial },
  ],
  colors: [VanillaColorTag.Yellow],
  unlockLevel: 26,
  scale: 3,
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Indian]: 80,
  },
  vanillaTags: {
    [VanillaFabricTag.Eclectic]: 50,
  },
  fabrics: [VanillaFabricType.Cotton],
  postProcessing: {
    blurStrength: 100,
  },
};

// not really complex enough to be considered "a design"
// but I did think of it myself
export const MonochromeWindowpanePlaid: Plaid = {
  name: "Monochrome Windowpane Plaid",
  colors: [VanillaColorTag.Black],
  unlockLevel: 16,
  scale: 18,
  vanillaTags: {
    [VanillaFabricTag.Formal]: 50,
    [VanillaFabricTag.Professional]: 50,
  },
  warp: [
    { size: 2, color: Cream },
    { size: 46, color: Shadow },
  ],
  weftSameAsWarp: true,
  weavePattern: WeavePattern.Twill2_2,
  fabrics: [VanillaFabricType.Cotton],
};

// trans rights
export const BubblegumPlaid: Plaid = {
  name: "Bubblegum Plaid",
  warp: [
    { size: 48, color: Cream },
    { size: 4, color: CarnationPink },
    { size: 8, color: Cream },
    { size: 48, color: CarnationPink },
    { size: 8, color: Cream },
    { size: 4, color: CarnationPink },
    { size: 48, color: Cream },
    { size: 4, color: SeaFoam },
    { size: 8, color: Cream },
    { size: 48, color: SeaFoam },
    { size: 8, color: Cream },
    { size: 4, color: SeaFoam },
  ],
  weftSameAsWarp: true,
  colors: [VanillaColorTag.White, VanillaColorTag.Pink, VanillaColorTag.Blue],
  unlockLevel: 20,
  scale: 10,
  weavePattern: WeavePattern.Twill2_2,
  fabrics: [VanillaFabricType.Cotton],
  vanillaTags: {
    [VanillaFabricTag.Romantic]: 25,
  },
};

// clan dress tartan, aka "loud macleod"
// K/32 Y4 K32 Y48 R/4
export const MacLeodTartan: Plaid = {
  name: "MacLeod Tartan",
  warp: [
    { size: 32, color: Shadow },
    { size: 4, color: Sunflower },
    { size: 32, color: Shadow },
    { size: 48, color: Sunflower },
    { size: 4, color: Pomegranate },
    { size: 48, color: Sunflower },
    { size: 32, color: Shadow },
    { size: 4, color: Sunflower },
  ],
  weftSameAsWarp: true,
  colors: [VanillaColorTag.Yellow],
  unlockLevel: 6,
  scale: 10,
  vanillaTags: {
    [VanillaFabricTag.Eclectic]: 50,
    [VanillaFabricTag.Elaborate]: 10,
  },
  weavePattern: WeavePattern.Twill2_2,
  fabrics: [VanillaFabricType.Cotton],
};

// Matsusaka city pattern 松阪木綿 枡格子
export const MasuKoushiCheck: Plaid = {
  name: "Masu-Koushi Check",
  warp: [
    { size: 32, color: AbyssalBlue },
    { size: 2, color: Cream },
    { size: 32, color: RainyDay },
    { size: 2, color: Cream },
  ],
  weftSameAsWarp: true,
  colors: [VanillaColorTag.Blue],
  unlockLevel: 12,
  scale: 18,
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Asian]: 50,
  },
  fabrics: [VanillaFabricType.Cotton],
  postProcessing: {
    blurStrength: 50,
  },
};

export const CandyMadras: Plaid = {
  name: "Candy Madras",
  warp: [
    { size: 16, color: SeaFoam },
    { size: 18, color: Cream },
    { size: 22, color: CarnationPink },
    { size: 4, color: Cobalt },
    { size: 2, color: SeaFoam },
    { size: 10, color: CarnationPink },
    { size: 4, color: SeaFoam },
    { size: 4, color: CarnationPink },
    { size: 16, color: SeaFoam },
    { size: 12, color: Cobalt },
    { size: 4, color: Cream },
    { size: 14, color: CarnationPink },
    { size: 4, color: SeaFoam },
    { size: 20, color: Cream },
    { size: 12, color: SeaFoam },
    { size: 22, color: CarnationPink },
    { size: 10, color: Cream },
    { size: 18, color: Pomegranate },
    { size: 10, color: CarnationPink },
    { size: 14, color: SeaFoam },
    { size: 14, color: Cream },
    { size: 2, color: SeaFoam },
    { size: 6, color: CarnationPink },
    { size: 2, color: Cream },
    { size: 6, color: Pomegranate },
    { size: 6, color: CarnationPink },
    { size: 8, color: SeaFoam },
    { size: 4, color: CarnationPink },
    { size: 16, color: Cobalt },
  ],
  weft: [
    { size: 6, color: SeaFoam },
    { size: 4, color: Cream },
    { size: 8, color: CarnationPink },
    { size: 18, color: Cream },
    { size: 14, color: Pomegranate },
    { size: 10, color: Cream },
    { size: 6, color: Pomegranate },
    { size: 18, color: Cobalt },
    { size: 4, color: SeaFoam },
    { size: 12, color: Cobalt },
    { size: 2, color: SeaFoam },
    { size: 8, color: Pomegranate },
    { size: 6, color: Cream },
    { size: 8, color: Cobalt },
    { size: 18, color: Pomegranate },
    { size: 2, color: Cobalt },
    { size: 6, color: Pomegranate },
    { size: 12, color: CarnationPink },
    { size: 16, color: Cream },
    { size: 10, color: Cobalt },
    { size: 10, color: CarnationPink },
    { size: 6, color: Cream },
    { size: 20, color: SeaFoam },
    { size: 8, color: Pomegranate },
    { size: 8, color: CarnationPink },
    { size: 14, color: Pomegranate },
    { size: 10, color: SeaFoam },
    { size: 18, color: Cobalt },
    { size: 18, color: SeaFoam },
  ],
  colors: [VanillaColorTag.White],
  unlockLevel: 21,
  scale: 3,
  vanillaTags: {
    [VanillaFabricTag.Eclectic]: 50,
  },
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Indian]: 80,
  },
  fabrics: [VanillaFabricType.Cotton],
  postProcessing: {
    blurStrength: 100,
  },
};

// inspired by assorted pink gothic lolita plaids
// eyeballed from google image results
export const DarkPinkPlaid: Plaid = {
  name: "Dark Pink Plaid",
  warp: [
    { size: 40, color: Shadow },
    { size: 4, color: Cream },
    { size: 8, color: Shadow },
    { size: 4, color: CarnationPink },
    { size: 4, color: Shadow },

    { size: 18, color: CarnationPink },
    { size: 2, color: Shadow },
    { size: 2, color: CarnationPink },
    { size: 2, color: Shadow },
    { size: 18, color: CarnationPink },

    { size: 4, color: Shadow },
    { size: 4, color: CarnationPink },
    { size: 8, color: Shadow },
    { size: 4, color: Cream },
  ],
  weftSameAsWarp: true,
  colors: [VanillaColorTag.Pink],
  unlockLevel: 7,
  scale: 10,
  vanillaTags: {
    [VanillaFabricTag.Gothic]: 50,
    [VanillaFabricTag.Cute]: 80,
    [VanillaFabricTag.Elaborate]: 10,
  },
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Lolita]: 25,
    [StylesExpandedFabricTag.Modern]: 25,
  },
  weavePattern: WeavePattern.Tabby,
  fabrics: [VanillaFabricType.Cotton],
  postProcessing: {
    blurStrength: 50,
  },
};

// original composite of the idea of "those pants every punk wore in the 90s"
export const PunkPlaid: Plaid = {
  name: "Punk Plaid",
  warp: [
    { size: 36, color: Pomegranate },
    { size: 6, color: Shadow },
    { size: 4, color: Cream },
    { size: 4, color: Shadow },
    { size: 4, color: Cream },
    { size: 6, color: Shadow },
    { size: 36, color: Pomegranate },
    { size: 8, color: Shadow },
  ],
  weftSameAsWarp: true,
  colors: [VanillaColorTag.Red],
  unlockLevel: 5,
  scale: 8,
  vanillaTags: {
    [VanillaFabricTag.Casual]: 50,
  },
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Alternative]: 50,
    [StylesExpandedFabricTag.Punk]: 10,
  },
  weavePattern: WeavePattern.Twill2_2,
  fabrics: [VanillaFabricType.Cotton],
};

// i can't believe it's not burberry!
// burberry sett: K24, W24, K24, LT84, R8
// original colorway
export const BlueberryPlaid: Plaid = {
  weftSameAsWarp: true,
  name: "Blueberry Plaid",
  warp: [
    { size: 24, color: AbyssalBlue },
    { size: 24, color: Cream },
    { size: 24, color: AbyssalBlue },
    { size: 84, color: DustyViolet },
    { size: 8, color: Cobalt },
    { size: 84, color: DustyViolet },
    { size: 24, color: AbyssalBlue },
    { size: 24, color: Cream },
  ],
  colors: [VanillaColorTag.Purple],
  unlockLevel: 15,
  scale: 5,
  vanillaTags: {
    [VanillaFabricTag.Elegant]: 50,
    [VanillaFabricTag.Glamour]: 25,
  },
  stylesExpandedTags: {},
  weavePattern: WeavePattern.Tabby,
  fabrics: [VanillaFabricType.Wool],
  postProcessing: {
    blurStrength: 50,
  },
};

// this one also definitely isn't burberry
export const OatberryPlaid: Plaid = {
  weftSameAsWarp: true,
  name: "Oatberry Plaid",
  warp: [
    { size: 24, color: Shadow },
    { size: 24, color: Cream },
    { size: 24, color: Shadow },
    { size: 84, color: Oatmeal },
    { size: 8, color: Pomegranate },
    { size: 84, color: Oatmeal },
    { size: 24, color: Shadow },
    { size: 24, color: Cream },
  ],
  colors: [VanillaColorTag.Brown],
  unlockLevel: 15,
  scale: 5,
  vanillaTags: {
    [VanillaFabricTag.Elegant]: 50,
    [VanillaFabricTag.Glamour]: 25,
  },
  stylesExpandedTags: {},
  weavePattern: WeavePattern.Tabby,
  fabrics: [VanillaFabricType.Wool],
  postProcessing: {
    blurStrength: 50,
  },
};

export const DustyVioletGingham: Plaid = {
  name: "Dusty Violet Gingham",
  weftSameAsWarp: true,
  warp: [
    { size: 24, color: DustyViolet },
    { size: 24, color: Cream },
  ],
  colors: [VanillaColorTag.Purple],
  unlockLevel: 9,
  weavePattern: WeavePattern.Tabby,
  fabrics: [VanillaFabricType.Cotton],
  scale: 20,
  vanillaTags: {
    [VanillaFabricTag.Casual]: 80,
    [VanillaFabricTag.Cute]: 80,
    [VanillaFabricTag.Daywear]: 80,
    [VanillaFabricTag.Romantic]: 50,
  },
};

// W78 B6 K12 Y6 K6 W6 K6 G16 R10 K6 R6 W6
export const RoyalStewartDress: Plaid = {
  warp: [
    { size: 78, color: Cream },
    { size: 6, color: Cobalt },
    { size: 12, color: Shadow },
    { size: 6, color: Sunflower },
    { size: 6, color: Shadow },
    { size: 6, color: Cream },
    { size: 6, color: Shadow },
    { size: 16, color: YoungPine },
    { size: 10, color: Pomegranate },
    { size: 6, color: Shadow },
    { size: 6, color: Pomegranate },
    { size: 6, color: Cream },
    { size: 6, color: Pomegranate },
    { size: 6, color: Shadow },
    { size: 10, color: Pomegranate },
    { size: 16, color: YoungPine },
    { size: 6, color: Shadow },
    { size: 6, color: Cream },
    { size: 6, color: Shadow },
    { size: 6, color: Sunflower },
    { size: 12, color: Shadow },
    { size: 6, color: Cobalt },
  ],
  weavePattern: WeavePattern.Twill2_2,
  weftSameAsWarp: true,
  name: "Royal Stewart Dress Tartan",
  colors: [VanillaColorTag.White, VanillaColorTag.Red],
  fabrics: [VanillaFabricType.Wool],
  unlockLevel: 11,
  scale: 8,
  postProcessing: {
    blurStrength: 30,
  },
  vanillaTags: {
    [VanillaFabricTag.Elegant]: 25,
    [VanillaFabricTag.Formal]: 80,
  },
  stylesExpandedTags: {},
};

export const AfternoonTeaPlaid: Plaid = {
  weftSameAsWarp: true,
  warp: [
    {
      size: 16,
      color: RootBeer,
    },
    { size: 8, color: Oatmeal },
    { size: 24, color: Cream },
    { size: 72, color: Oatmeal },
    { size: 98, color: Cream },
    { size: 16, color: RainyDay },
    { size: 98, color: Cream },
    { size: 72, color: Oatmeal },
    { size: 24, color: Cream },
    { size: 8, color: Oatmeal },
  ],
  name: "Afternoon Tea Plaid",
  fabrics: [VanillaFabricType.Wool],
  weavePattern: WeavePattern.Twill2_2,
  vanillaTags: {
    [VanillaFabricTag.Casual]: 50,
    [VanillaFabricTag.Daywear]: 50,
  },
  stylesExpandedTags: {},
  postProcessing: {
    blurStrength: 10,
  },
  unlockLevel: 13,
  scale: 10,
  colors: [VanillaColorTag.Brown],
};

export const BiscuitPlaid: Plaid = {
  weftSameAsWarp: true,
  warp: [
    { size: 32, color: Oatmeal },
    { size: 4, color: RootBeer },
    { size: 16, color: Oatmeal },
    { size: 4, color: RootBeer },
    { size: 16, color: Oatmeal },
    { size: 4, color: RootBeer },
    { size: 32, color: Oatmeal },
    { size: 8, color: Cream },
  ],
  name: "Biscuit Plaid",
  colors: [VanillaColorTag.Brown],
  unlockLevel: 11,
  scale: 10,
  fabrics: [VanillaFabricType.Cotton],
};

// export const SunsetPlaid: Plaid = {
//   weftSameAsWarp: true,
//   warp: [
//     { size: 4, color: AbyssalBlue },
//     { size: 16, color: Sunflower },
//     { size: 8, color: Pumpkin },
//     { size: 24, color: CarnationPink },
//     { size: 8, color: Cream },
//     { size: 24, color: SeaFoam },
//     { size: 8, color: Cream },
//     { size: 24, color: CarnationPink },
//     { size: 8, color: Pumpkin },
//     { size: 16, color: Sunflower },
//   ],
//   name: "Sunset Plaid",
//   fabrics: [VanillaFabricType.Wool],
//   unlockLevel: 17,
//   scale: 10,
//   colors: [VanillaColorTag.Blue, VanillaColorTag.Pink],
//   postProcessing: {
//     blurStrength: 10,
//   },
//   weavePattern: WeavePattern.Tabby,
// };
