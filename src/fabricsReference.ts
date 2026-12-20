import { TagMap } from "./util/tagMapToWeightsList";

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
  Gothic = "Gothic",
  Patterned = "Patterned",
  Playful = "Playful",
  Professional = "Professional",
  Risque = "Risqué", // todo figure out the accent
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

export const COTTON_BASE_FABRIC = "CottonWhite";
export const WOOL_BASE_FABRIC = "WhiteWool";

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

export const DEFAULT_COTTON_TAGS_VANILLA: TagMap = {
  [VanillaFabricTag.Cool]: 50,
  [VanillaFabricTag.Casual]: 50,
  [VanillaFabricTag.Daywear]: 50,
  [VanillaFabricTag.Workwear]: 50,
};
export const DEFAULT_COTTON_TAGS_SE: TagMap = {};
export const DEFAULT_WOOL_TAGS_VANILLA: TagMap = {
  [VanillaFabricTag.Warm]: 50,
};
export const DEFAULT_WOOL_TAGS_SE: TagMap = {};
export const DEFAULT_PLAIN_COLOR_TAGS_VANILLA: TagMap = {
  [VanillaFabricTag.Simple]: 80,
};
export const DEFAULT_PLAIN_COLOR_TAGS_SE: TagMap = {};
export const DEFAULT_PLAID_TAGS_VANILLA: TagMap = {
  [VanillaFabricTag.Patterned]: 50,
};
export const DEFAULT_PLAID_TAGS_SE: TagMap = {
  [StylesExpandedFabricTag.Geometric]: 50,
  [StylesExpandedFabricTag.Butch]: 25,
};
