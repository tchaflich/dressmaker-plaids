import { TagMap } from "./util/tagMapToWeightsList";

export enum PatternType {
  Solid = "solid-color",
  Plaid = "plaid",
}

export enum VanillaFabricType {
  Burlap = "Burlap",
  Cotton = "Cotton",
  Lace = "Lace",
  Linen = "Linen",
  Sequin = "Sequin",
  Silk = "Silk",
  Velvet = "Velvet",
  Wool = "Wool",
}

export enum VanillaFabricTag {
  Casual = "Casual",
  Cool = "Cool",
  Cute = "Cute",
  Daywear = "Daywear",
  Eclectic = "Eclectic",
  Elaborate = "Elaborate",
  Elegant = "Elegant",
  Eveningwear = "Eveningwear",
  Flowers = "Flowers",
  Formal = "Formal",
  Glamour = "Glamour",
  Gothic = "Goth",
  Patterned = "Patterned",
  Playful = "Playful",
  Professional = "Professional",
  Risque = "Risque",
  Romantic = "Romantic",
  Sheer = "Sheer",
  Shimmering = "Shimmering",
  Simple = "Simple",
  Uncomfortable = "Uncomfortable",
  Warm = "Warm",
  Workwear = "Workwear",
}

export enum StylesExpandedFabricTag {
  Medieval = "stylesexpanded.Medieval",
  Fantasy = "stylesexpanded.Fantasy",
  Futuristic = "stylesexpanded.Futuristic",
  Modern = "stylesexpanded.Modern",
  Lolita = "stylesexpanded.Lolita",
  Kawaii = "stylesexpanded.Kawaii",
  Retro = "stylesexpanded.Retro",
  Punk = "stylesexpanded.Punk",
  Alternative = "stylesexpanded.Alternative",
  Butch = "stylesexpanded.Butch",
  Western = "stylesexpanded.Western",
  Geometric = "stylesexpanded.Geometric",
  African = "stylesexpanded.African",
  Asian = "stylesexpanded.Asian",
  NativeAmerican = "stylesexpanded.NativeAmerican",
  MiddleEastern = "stylesexpanded.MiddleEastern",
  Indian = "stylesexpanded.Indian",
  Winter = "stylesexpanded.Winter",
  Summer = "stylesexpanded.Summer",
  Spring = "stylesexpanded.Spring",
  Autumn = "stylesexpanded.Autumn",
}

export enum VanillaColorTag {
  White = "White",
  Black = "Black",
  Blue = "Blue",
  Brown = "Brown",
  Green = "Green",
  Grey = "Grey",
  Orange = "Orange",
  Pink = "Pink",
  Purple = "Purple",
  Red = "Red",
  Yellow = "Yellow",
}

export const BASE_FABRIC: Partial<Record<VanillaFabricType, string>> = {
  [VanillaFabricType.Cotton]: "CottonWhite",
  [VanillaFabricType.Wool]: "WhiteWool",
};

export const BASE_MATERIAL_ARGS: Partial<Record<VanillaFabricType, object>> = {
  [VanillaFabricType.Cotton]: {
    shader: "$defaultFabricShader",
    floats: {
      _NormalStrength: 0.5,
      _ReflectionStrength: 0.05,
      _Smoothness: 0.05,
    },
    mainTextureScale: [12.0, 12.0],
    color: "#ffffff",
  },
  [VanillaFabricType.Wool]: {
    shader: "$defaultFabricShader",
    floats: {
      _NormalStrength: 0.5,
      _ReflectionStrength: 0.05,
      _Smoothness: 0.05,
    },
    mainTextureScale: [12.0, 12.0],
    color: "#f7f2e9",
  },
};

export type DefaultTags = {
  vanillaTags: TagMap;
  stylesExpandedTags: TagMap;
};

export const DEFAULT_FABRIC_TYPE_TAGS: Partial<
  Record<VanillaFabricType, DefaultTags>
> = {
  [VanillaFabricType.Cotton]: {
    vanillaTags: {
      [VanillaFabricTag.Cool]: 50,
      [VanillaFabricTag.Casual]: 50,
      [VanillaFabricTag.Daywear]: 50,
      [VanillaFabricTag.Workwear]: 50,
    },
    stylesExpandedTags: {},
  },
  [VanillaFabricType.Wool]: {
    vanillaTags: {
      [VanillaFabricTag.Warm]: 50,
    },
    stylesExpandedTags: {},
  },
};

export const DEFAULT_PATTERN_TYPE_TAGS: Record<PatternType, DefaultTags> = {
  [PatternType.Solid]: {
    vanillaTags: {
      [VanillaFabricTag.Simple]: 80,
    },
    stylesExpandedTags: {},
  },
  [PatternType.Plaid]: {
    vanillaTags: {
      [VanillaFabricTag.Patterned]: 80,
    },
    stylesExpandedTags: { [StylesExpandedFabricTag.Geometric]: 80 },
  },
};

/** @deprecated */
export const COTTON_BASE_FABRIC = "CottonWhite";

/** @deprecated */
export const WOOL_BASE_FABRIC = "WhiteWool";

/** @deprecated */
export const COTTON_MATERIAL_ARGS = {
  shader: "$defaultFabricShader",
  floats: {
    _NormalStrength: 0.5,
    _ReflectionStrength: 0.05,
    _Smoothness: 0.05,
  },
  mainTextureScale: [12.0, 12.0],
  color: "#ffffff",
};

/** @deprecated */
export const WOOL_MATERIAL_ARGS = {
  shader: "$defaultFabricShader",
  floats: {
    _NormalStrength: 0.5,
    _ReflectionStrength: 0.05,
    _Smoothness: 0.05,
  },
  mainTextureScale: [12.0, 12.0],
  color: "#f7f2e9",
};

// setting up the default tags for fabrics
// they can be overridden by specific tags
/** @deprecated */
export const DEFAULT_COTTON_TAGS_VANILLA: TagMap = {
  [VanillaFabricTag.Cool]: 50,
  [VanillaFabricTag.Casual]: 50,
  [VanillaFabricTag.Daywear]: 50,
  [VanillaFabricTag.Workwear]: 50,
};

/** @deprecated */
export const DEFAULT_COTTON_TAGS_SE: TagMap = {};

/** @deprecated */
export const DEFAULT_WOOL_TAGS_VANILLA: TagMap = {
  [VanillaFabricTag.Warm]: 50,
};

/** @deprecated */
export const DEFAULT_WOOL_TAGS_SE: TagMap = {};

/** @deprecated */
export const DEFAULT_PLAIN_COLOR_TAGS_VANILLA: TagMap = {
  [VanillaFabricTag.Simple]: 80,
};

/** @deprecated */
export const DEFAULT_PLAIN_COLOR_TAGS_SE: TagMap = {};

/** @deprecated */
export const DEFAULT_PLAID_TAGS_VANILLA: TagMap = {
  [VanillaFabricTag.Patterned]: 80,
};

/** @deprecated */
export const DEFAULT_PLAID_TAGS_SE: TagMap = {
  [StylesExpandedFabricTag.Geometric]: 80,
};
