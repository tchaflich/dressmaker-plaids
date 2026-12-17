import { BuffaloCheck, WinterTartan } from "./plaids";
import { Cream, Evergreen, Pomegranate, Shadow, Sunflower } from "./colors";
import { clone, lowerCase } from "lodash";
import { VanillaFabricType } from "./fabrics";
import { StylesExtendedFabricTag } from "./fabricTags";
import { getPackageVersion } from "./util/getPackageVersion";
import { cpSync } from "node:fs";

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

const fabricsVanilla = [];
const fabricsStylesExtended = [];

// set up basic color coordinating fabrics
[Pomegranate, Sunflower, Shadow, Evergreen, Cream].forEach((color) => {
  // do I need to create a png for these or can I just say "hey this is just a color"
  console.log(color);

  // cotton version
  const simpleColorCotton = {
    id: lowerCase(`${color.name}-cotton`),
    name: `${color.name} + ${color.tag} + Cotton`, // Sunflower Yellow Cotton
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
    texture: "todo png?",
    material: {
      shader: "$defaultFabricShader",
      floats: {
        _NormalStrength: 0.5,
        _ReflectionStrength: 0.05,
        _Smoothness: 0.05,
        // todo tint
      },
    },
  };
  fabricsVanilla.push(clone(simpleColorCotton));
  simpleColorCotton.tagWeights = [
    ...simpleColorCotton.tagWeights,
    // todo: figure out SE tags
    { tag: StylesExtendedFabricTag.Spring, weight: 10 },
  ];
  fabricsStylesExtended.push(simpleColorCotton);

  // wool version
  const simpleColorWool = {
    id: lowerCase(`${color.name}-wool`),
    name: `${color.name} + ${color.tag} + Wool`, // Sunflower Yellow Wool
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
    texture: "todo png?",
    material: {
      shader: "$defaultFabricShader",
      floats: {
        _NormalStrength: 0.5,
        _ReflectionStrength: 0.05,
        _Smoothness: 0.05,
        // todo tint
      },
    },
  };
  fabricsVanilla.push(clone(simpleColorWool));
  simpleColorWool.tagWeights = [
    ...simpleColorWool.tagWeights,
    // todo: figure out SE tags
    { tag: StylesExtendedFabricTag.Winter, weight: 10 },
  ];
  fabricsStylesExtended.push(simpleColorWool);
});

// the main event - the plaidsssss
[BuffaloCheck, WinterTartan].forEach((plaid) => {
  // todo
  console.log(plaid);
});

// generate mod.json file for both versions

const modFileWithoutFabrics = {
  id: "alsciaucat-plaids",
  name: "Plaids & Coordinates - Cotton & Wool",
  author: "alsciaucat",
  version: getPackageVersion(),
  description: "A set of plaid & checked fabrics, plus their base colors",
  banner: "pack-banner.png",
};

console.log(modFileWithoutFabrics);
