import { clone } from "lodash";
import { cpSync, writeFileSync } from "node:fs";
import { Cream, Evergreen, Pomegranate, Shadow, Sunflower } from "./colors";
import {
  StylesExpandedFabricTag,
  VanillaColorTag,
  VanillaFabricType,
} from "./fabricsReference";
import { BuffaloCheck, WinterTartan } from "./plaids";
import { getPackageVersion } from "./util/getPackageVersion";
import { nameToId } from "./util/nameToId";

// generates mod files, zips them, and stores them in build folder

// import plaid definitions and create images (imagemagick? pngjs?)
// save these in the build folder in an img/ subfolder
// also generate solids for colors used
// todo: texture maps?

// create mod.json following modloader standards
// do this once for vanilla and once for stylesexenteded, if using it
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

// set up basic color coordinating fabrics
[Pomegranate, Sunflower, Shadow, Evergreen, Cream].forEach((color) => {
  // do I need to create a png for these or can I just say "hey this is just a color"
  console.log("todo, create png", color);

  // cotton version
  const cottonName = `${color.name} ${color.tag} Cotton`;
  const simpleColorCotton = {
    id: nameToId(cottonName),
    name: cottonName,
    fabricType: VanillaFabricType.Cotton,
    colors: [color.tag],
    cost: 20,
    unlockLevel: 1,
    tagWeights: [
      {
        tag: "Casual",
        weight: 50.0,
      },
      {
        tag: "Daywear",
        weight: 25.0,
      },
      {
        tag: "Eclectic",
        weight: 10.0,
      },
      {
        tag: "Simple",
        weight: 50.0,
      },
      {
        tag: "Cool",
        weight: 25.0,
      },
      {
        tag: "Workwear",
        weight: 80.0,
      },
    ],
    texture: "placeholder-fabric-texture.png", // TODO
    material: cottonMaterialArgs,
  };
  fabricsVanilla.push(clone(simpleColorCotton));
  simpleColorCotton.tagWeights = [
    ...simpleColorCotton.tagWeights,
    // todo: figure out SE tags
    { tag: StylesExpandedFabricTag.Spring, weight: 10 },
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
    tagWeights: [
      {
        tag: "Casual",
        weight: 50.0,
      },
      {
        tag: "Daywear",
        weight: 25.0,
      },
      {
        tag: "Eclectic",
        weight: 10.0,
      },
      {
        tag: "Simple",
        weight: 50.0,
      },
      {
        tag: "Cool",
        weight: 25.0,
      },
      {
        tag: "Workwear",
        weight: 80.0,
      },
    ],
    texture: "placeholder-fabric-texture.png",
    material: woolMaterialArgs,
  };
  fabricsVanilla.push(clone(simpleColorWool));
  simpleColorWool.tagWeights = [
    ...simpleColorWool.tagWeights,
    // todo: figure out SE tags
    { tag: StylesExpandedFabricTag.Winter, weight: 10 },
  ];
  fabricsStylesExpanded.push(simpleColorWool);
});

// the main event - the plaidsssss
[BuffaloCheck, WinterTartan].forEach((plaid) => {
  const vanillaColorTags: Set<VanillaColorTag> = new Set();

  console.log("todo create png", plaid);

  plaid.warp.forEach((stripe) => {
    vanillaColorTags.add(stripe.color.tag);
  });
  plaid.weft.forEach((stripe) => {
    vanillaColorTags.add(stripe.color.tag);
  });

  const cottonName = `${plaid.name} Cotton Plaid`;
  const cottonPlaid = {
    id: nameToId(cottonName),
    name: cottonName,
    fabricType: VanillaFabricType.Cotton,
    colors: Array.from(vanillaColorTags),
    cost: 30, // set this on the plaid definition? maybe?
    unlockLevel: plaid.unlockLevel,
    tagWeights: [], // todoooo
    texture: "placeholder-fabric-texture.png",
    material: cottonMaterialArgs,
  };

  const woolName = `${plaid.name} Wool Plaid`;
  const woolPlaid = {
    id: nameToId(woolName),
    name: woolName,
    fabricType: VanillaFabricType.Wool,
    colors: Array.from(vanillaColorTags),
    cost: 30, // set this on the plaid definition? maybe?
    unlockLevel: plaid.unlockLevel,
    tagWeights: [], // todoooo
    texture: "placeholder-fabric-texture.png",
    material: woolMaterialArgs,
  };

  fabricsVanilla.push(cottonPlaid);
  fabricsVanilla.push(woolPlaid);
});

// -----------------------------------------
// generate mod.json file for both versions
// -----------------------------------------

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
