import {
  StylesExpandedFabricTag,
  VanillaColorTag,
  VanillaFabricTag,
} from "./fabricsReference";
import { TagMap } from "./util/tagMapToWeightsList";

// color names should be just whimsical enough to avoid name collisions
// ie, we don't want to have two different "Charcoal Black Cotton" fabrics
// colors should also not be visually indistinct from vanilla

export type Color = {
  code: string; // #bada55
  tag: VanillaColorTag; // VanillaColorTag.Yellow
  name: string; // Badass (NOTE: fabric will be named "Badass Yellow Cotton/Wool")
  vanillaTags?: TagMap;
  stylesExpandedTags?: TagMap;
};

// name from flat UI colors, color not the same though
export const Pomegranate: Color = {
  code: "#cc3131",
  tag: VanillaColorTag.Red,
  name: "Pomegranate",
  vanillaTags: {
    [VanillaFabricTag.Playful]: 10,
    [VanillaFabricTag.Risque]: 10,
  },
};

// original name
export const Shadow: Color = {
  code: "#141618",
  tag: VanillaColorTag.Black,
  name: "Shadow",
  vanillaTags: {
    [VanillaFabricTag.Gothic]: 50,
    [VanillaFabricTag.Professional]: 25,
    [VanillaFabricTag.Formal]: 25,
    [VanillaFabricTag.Risque]: 25,
    [VanillaFabricTag.Elegant]: 10,
  },
};

// original/common name
export const Sunflower: Color = {
  code: "#f1c40f",
  tag: VanillaColorTag.Yellow,
  name: "Sunflower",
  vanillaTags: {
    [VanillaFabricTag.Playful]: 50,
    [VanillaFabricTag.Cute]: 50,
  },
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Summer]: 50,
  },
};

// original/common name
export const Pumpkin: Color = {
  code: "#FF7518",
  tag: VanillaColorTag.Orange,
  name: "Pumpkin",
  vanillaTags: {
    [VanillaFabricTag.Playful]: 50,
    [VanillaFabricTag.Eclectic]: 25,
  },
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Autumn]: 50,
  },
};

// common name
export const Cream: Color = {
  code: "#e6e5d0",
  tag: VanillaColorTag.White,
  name: "Cream",
  vanillaTags: {
    [VanillaFabricTag.Romantic]: 25,
  },
};

// original name
export const YoungPine: Color = {
  code: "#043d38",
  tag: VanillaColorTag.Green,
  name: "Young Pine",
  vanillaTags: {},
  stylesExpandedTags: {},
};

// original name
export const AbyssalBlue: Color = {
  code: "#142349",
  tag: VanillaColorTag.Blue,
  name: "Abyssal",
};

// named with colorKit
export const Terrestrial: Color = {
  code: "#256b4f",
  tag: VanillaColorTag.Green,
  name: "Terrestrial",
};

// named with colorMaker (wikipedia color names)
// though I abbreviated it down from "cosmic cobalt"
export const Cobalt: Color = {
  code: "#2d2d7f",
  tag: VanillaColorTag.Blue,
  name: "Cobalt",
};

// original name
export const RootBeer: Color = {
  code: "#3a160a",
  tag: VanillaColorTag.Brown,
  name: "Root Beer",
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Autumn]: 25,
  },
};

// common name
export const Oxblood: Color = {
  code: "#4A0404",
  tag: VanillaColorTag.Red,
  name: "Oxblood",
  vanillaTags: {
    [VanillaFabricTag.Professional]: 25,
    [VanillaFabricTag.Risque]: 10,
    [VanillaFabricTag.Gothic]: 25,
  },
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Autumn]: 25,
  },
};

// original name
export const RainyDay: Color = {
  code: "#4f728e",
  tag: VanillaColorTag.Blue,
  name: "Rainy Day",
  vanillaTags: {
    [VanillaFabricTag.Professional]: 10,
  },
};

// named with colorNamer (wikipedia set)
export const CarnationPink: Color = {
  code: "#FFACC2",
  name: "Carnation",
  tag: VanillaColorTag.Pink,
  vanillaTags: {
    [VanillaFabricTag.Cute]: 80,
    [VanillaFabricTag.Romantic]: 50,
  },
};

// named with colorNamer (risograph colors set)
export const SeaFoam: Color = {
  code: "#7cc5bc",
  name: "Sea Foam",
  tag: VanillaColorTag.Blue,
  vanillaTags: {
    [VanillaFabricTag.Cute]: 80,
    [VanillaFabricTag.Romantic]: 25,
  },
};

export const DustyViolet: Color = {
  code: "#b090c7",
  name: "Dusty Violet",
  tag: VanillaColorTag.Purple,
  vanillaTags: {
    [VanillaFabricTag.Cute]: 80,
    [VanillaFabricTag.Romantic]: 25,
  },
};

export const Oatmeal: Color = {
  code: "#bb9e7c",
  name: "Oatmeal",
  tag: VanillaColorTag.Brown,
  vanillaTags: {},
  stylesExpandedTags: {},
};

// consider:
// FG #A07C58
// LT #A08858
// candy purple #9E3AC3 or #7913df
// marina #14c89d
// dreamy #BB8ADA
// cotton abstract pastel splashes: #d9b1ba, #c4cdcc, #c5d2cd
