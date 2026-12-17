import { VanillaColorTag, VanillaFabricTag } from "./fabricsReference";
import { TagMap } from "./util/tagMapToWeightsList";

export type Color = {
  code: string; // #bada55
  tag: VanillaColorTag; // VanillaColorTag.Yellow
  name: string; // Badass
  vanillaTags?: TagMap;
  stylesExpandedTags?: TagMap;
};

export const Pomegranate: Color = {
  code: "#c53728",
  tag: VanillaColorTag.Red,
  name: "Pomegranate",
  vanillaTags: {
    [VanillaFabricTag.Playful]: 10,
    [VanillaFabricTag.Risque]: 10,
  },
};

export const Shadow: Color = {
  code: "#252b31",
  tag: VanillaColorTag.Black,
  name: "Shadow",
  vanillaTags: {
    [VanillaFabricTag.Gothic]: 50,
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
};

export const Cream: Color = {
  code: "#e6e5d0",
  tag: VanillaColorTag.White,
  name: "Cream",
};

export const Evergreen: Color = {
  code: "#05472a",
  tag: VanillaColorTag.Green,
  name: "Evergreen",
};
