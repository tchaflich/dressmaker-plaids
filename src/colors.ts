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

export const Pomegranate: Color = {
  code: "#cc3131",
  tag: VanillaColorTag.Red,
  name: "Pomegranate",
  vanillaTags: {
    [VanillaFabricTag.Playful]: 10,
    [VanillaFabricTag.Risque]: 10,
  },
};

export const Shadow: Color = {
  code: "#141618",
  tag: VanillaColorTag.Black,
  name: "Shadow",
  vanillaTags: {
    [VanillaFabricTag.Gothic]: 50,
    [VanillaFabricTag.Professional]: 25,
    [VanillaFabricTag.Formal]: 25,
  },
};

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

export const Pumpkin: Color = {
  code: "#FF7518",
  tag: VanillaColorTag.Orange,
  name: "Pumpkin",
  vanillaTags: {
    [VanillaFabricTag.Playful]: 50,
  },
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Autumn]: 50,
  },
};

export const Cream: Color = {
  code: "#e6e5d0",
  tag: VanillaColorTag.White,
  name: "Cream",
};

export const YoungPine: Color = {
  code: "#043d38",
  tag: VanillaColorTag.Green,
  name: "Young Pine",
  vanillaTags: {},
  stylesExpandedTags: {},
};

export const AbyssalBlue: Color = {
  code: "#142349",
  tag: VanillaColorTag.Blue,
  name: "Abyssal",
};

export const Terrestrial: Color = {
  code: "#256b4f",
  tag: VanillaColorTag.Green,
  name: "Terrestrial",
};

export const Cobalt: Color = {
  code: "#2d2d7f",
  tag: VanillaColorTag.Blue,
  name: "Cobalt",
};

export const RootBeer: Color = {
  code: "#3a160a",
  tag: VanillaColorTag.Brown,
  name: "Root Beer",
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Autumn]: 25,
  },
};

export const Oxblood: Color = {
  code: "#4A0404",
  tag: VanillaColorTag.Red,
  name: "Oxblood",
  vanillaTags: {
    [VanillaFabricTag.Professional]: 25,
  },
  stylesExpandedTags: {
    [StylesExpandedFabricTag.Autumn]: 25,
  },
};

export const RainyDay: Color = {
  code: "#4f728e",
  tag: VanillaColorTag.Blue,
  name: "Rainy Day",
  vanillaTags: {
    [VanillaFabricTag.Professional]: 10,
  },
};
