import { clone } from "lodash";
import { cpSync, writeFileSync } from "node:fs";
import { Cream, Evergreen, Pomegranate, Shadow, Sunflower } from "./colors";
import {
  StylesExpandedFabricTag,
  VanillaFabricTag,
  VanillaFabricType,
} from "./fabricsReference";
import { BuffaloCheck, WinterTartan } from "./plaids";
import { getPackageVersion } from "./util/getPackageVersion";
import { nameToId } from "./util/nameToId";
import { TagMap, tagMapToWeightsList } from "./util/tagMapToWeightsList";
import { generateBuffer, saveBufferToPng } from "./util/makeImage";

// generates mod files, zips them, and stores them in build folder

// import plaid definitions and create images (imagemagick? pngjs?)
// save these in the build folder in an img/ subfolder
// also generate solids for colors used
// todo: texture maps?

// create mod.json following modloader standards
// do this once for vanilla and once for styles-expanded, if using it
// don't have to do the images twice if can control which files are zipped not the whole folder

// create an archive for normal mod and one for SE
// use current version number from package.json ?

// big questions:
// how tall is the fabric in pixels? how do I do repeats better?
// do the tags have the same code for internationalized versions?

// -------------------------------

// static assets - pack banner + anything else that pops up
cpSync("./assets", "./build", { recursive: true });

const fabricsVanilla: Array<object> = [];
const fabricsStylesExpanded: Array<object> = [];

// shader stuff

const cottonMaterialArgs = {
  shader: "$defaultFabricShader",
  floats: {
    _NormalStrength: 0.5,
    _ReflectionStrength: 0.05,
    _Smoothness: 0.05,
  },
};
const woolMaterialArgs = {
  shader: "$defaultFabricShader",
  floats: {
    _NormalStrength: 0.5,
    _ReflectionStrength: 0.05,
    _Smoothness: 0.05,
  },
};

// setting up the default tags for fabrics
// they can be overridden by specific tags

const defaultCottonTagsVanilla: TagMap = {
  [VanillaFabricTag.Cool]: 50,
  [VanillaFabricTag.Casual]: 50,
  [VanillaFabricTag.Daywear]: 50,
  [VanillaFabricTag.Workwear]: 50,
};
const defaultCottonTagsSE: TagMap = {};
const defaultWoolTagsVanilla: TagMap = {
  [VanillaFabricTag.Warm]: 50,
};
const defaultWoolTagsSE: TagMap = {};
const defaultPlainColorTagsVanilla: TagMap = {
  [VanillaFabricTag.Simple]: 80,
};
const defaultPlainColorTagsSE: TagMap = {};
const defaultPlaidTagsVanilla: TagMap = {
  [VanillaFabricTag.Patterned]: 50,
};
const defaultPlaidTagsSE: TagMap = {
  [StylesExpandedFabricTag.Geometric]: 50,
  [StylesExpandedFabricTag.Butch]: 25,
};

// set up basic color coordinating fabrics

[Pomegranate, Sunflower, Shadow, Evergreen, Cream].forEach(async (color) => {
  const { width, height, buffer } = generateBuffer(
    [{ color, size: 1 }],
    [{ color, size: 1 }],
  );
  const filename = `${nameToId(color.name)}.png`;
  await saveBufferToPng({
    buffer,
    width,
    height,
    scale: 2,
    filename: `build/${filename}`,
  });

  // cotton version
  const cottonName = `${color.name} ${color.tag} Cotton`;
  const simpleColorCotton = {
    id: nameToId(cottonName),
    name: cottonName,
    fabricType: VanillaFabricType.Cotton,
    colors: [color.tag],
    cost: 20,
    unlockLevel: 1,
    tagWeights: tagMapToWeightsList({
      ...defaultCottonTagsVanilla,
      ...defaultPlainColorTagsVanilla,
    }),
    texture: filename,
    material: cottonMaterialArgs,
  };
  fabricsVanilla.push(clone(simpleColorCotton));
  simpleColorCotton.tagWeights = [
    ...simpleColorCotton.tagWeights,
    ...tagMapToWeightsList({
      ...defaultCottonTagsSE,
      ...defaultPlainColorTagsSE,
    }),
  ];
  fabricsStylesExpanded.push(simpleColorCotton);

  // wool version
  const woolName = `${color.name} ${color.tag} Wool`;
  const simpleColorWool = {
    id: nameToId(woolName),
    name: woolName,
    fabricType: VanillaFabricType.Wool,
    colors: [color.tag],
    cost: 20,
    unlockLevel: 2,
    tagWeights: tagMapToWeightsList({
      ...defaultWoolTagsVanilla,
      ...defaultPlainColorTagsVanilla,
    }),
    texture: filename,
    material: woolMaterialArgs,
  };
  fabricsVanilla.push(clone(simpleColorWool));
  simpleColorWool.tagWeights = [
    ...simpleColorWool.tagWeights,
    ...tagMapToWeightsList({
      ...defaultWoolTagsSE,
      ...defaultPlainColorTagsSE,
    }),
  ];
  fabricsStylesExpanded.push(simpleColorWool);
});

// the main event - the plaids :3

[BuffaloCheck, WinterTartan].forEach(async (plaid) => {
  const { width, height, buffer } = generateBuffer(plaid.warp, plaid.weft);
  const filename = `${nameToId(plaid.name)}.png`;
  await saveBufferToPng({
    buffer,
    width,
    height,
    scale: 2,
    filename: `build/${filename}`,
  });

  const cottonName = `${plaid.name} Cotton`;
  const cottonPlaidVanilla = {
    id: nameToId(cottonName),
    name: cottonName,
    fabricType: VanillaFabricType.Cotton,
    colors: plaid.colors,
    cost: 30, // set this on the plaid definition? maybe?
    unlockLevel: plaid.unlockLevel,
    tagWeights: tagMapToWeightsList({
      ...defaultCottonTagsVanilla,
      ...defaultPlaidTagsVanilla,
      ...plaid.vanillaTags,
    }),
    texture: filename,
    material: cottonMaterialArgs,
  };
  const cottonPlaidSE = {
    ...cottonPlaidVanilla,
    tagWeights: [
      ...cottonPlaidVanilla.tagWeights,
      ...tagMapToWeightsList({
        ...defaultCottonTagsSE,
        ...defaultPlaidTagsSE,
        ...plaid.stylesExpandedTags,
      }),
    ],
  };

  const woolName = `${plaid.name} Wool`;
  const woolPlaidVanilla = {
    id: nameToId(woolName),
    name: woolName,
    fabricType: VanillaFabricType.Wool,
    colors: plaid.colors,
    cost: 30, // set this on the plaid definition? maybe?
    unlockLevel: plaid.unlockLevel,
    tagWeights: tagMapToWeightsList({
      ...defaultWoolTagsVanilla,
      ...defaultPlaidTagsVanilla,
      ...plaid.vanillaTags,
    }),
    texture: filename,
    material: woolMaterialArgs,
  };
  const woolPlaidSE = {
    ...woolPlaidVanilla,
    tagWeights: [
      ...woolPlaidVanilla.tagWeights,
      ...tagMapToWeightsList({
        ...defaultWoolTagsSE,
        ...defaultPlaidTagsSE,
        ...plaid.stylesExpandedTags,
      }),
    ],
  };

  fabricsVanilla.push(cottonPlaidVanilla);
  fabricsVanilla.push(woolPlaidVanilla);

  fabricsStylesExpanded.push(cottonPlaidSE);
  fabricsStylesExpanded.push(woolPlaidSE);
});

// generate mod.json file for both versions

// without SE tags (vanilla mode)
writeFileSync(
  "./build/mod-vanilla.json",
  JSON.stringify(
    {
      id: "alsciaucat-plaids",
      name: "Plaids & Coordinates - Cotton & Wool",
      author: "alsciaucat",
      version: getPackageVersion(),
      description: "A set of plaid & checked fabrics, plus their base colors",
      banner: "pack-banner.png",
      fabrics: fabricsVanilla,
    },
    null,
    2,
  ),
);

// with SE tags
writeFileSync(
  "./build/mod-styles-expanded.json",
  JSON.stringify(
    {
      id: "alsciaucat-plaids-styles-expanded",
      name: "Plaids & Coordinates - Cotton & Wool (Styles Expanded Edition)",
      author: "alsciaucat",
      version: getPackageVersion(),
      description:
        "A set of plaid & checked fabrics, plus their base colors. Includes Styles Expanded tags.",
      banner: "pack-banner.png",
      fabrics: fabricsStylesExpanded,
    },
    null,
    2,
  ),
);
