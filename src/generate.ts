import AdmZip from "adm-zip";
import { clone } from "lodash";
import { mkdirSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { rimrafSync } from "rimraf";
import {
  AbyssalBlue,
  Cobalt,
  Cream,
  Pomegranate,
  Shadow,
  Sunflower,
  Terrestrial,
  YoungPine,
} from "./colors";
import {
  COTTON_BASE_FABRIC,
  COTTON_MATERIAL_ARGS,
  DEFAULT_COTTON_TAGS_SE,
  DEFAULT_COTTON_TAGS_VANILLA,
  DEFAULT_PLAID_TAGS_SE,
  DEFAULT_PLAID_TAGS_VANILLA,
  DEFAULT_PLAIN_COLOR_TAGS_SE,
  DEFAULT_PLAIN_COLOR_TAGS_VANILLA,
  DEFAULT_WOOL_TAGS_SE,
  DEFAULT_WOOL_TAGS_VANILLA,
  VanillaFabricType,
  WOOL_BASE_FABRIC,
  WOOL_MATERIAL_ARGS,
} from "./fabricsReference";
import {
  BlackWatchTartan,
  BuffaloCheck,
  CarmichaelTartan,
  SunflowerCreamCheck,
} from "./plaids";
import { getPackageVersion } from "./util/getPackageVersion";
import { generateBuffer, saveBufferToPng } from "./util/makeImage";
import { nameToId } from "./util/nameToId";
import { tagMapToWeightsList } from "./util/tagMapToWeightsList";

// -------------------------------
// big questions:
// how tall is the fabric in pixels? how do I do repeats better?
// do the tags have the same code for internationalized versions?
// how do I make a texture map? do I have to?
// -------------------------------

rimrafSync("build");
mkdirSync("build");
mkdirSync("build/img");

const filePromises: Array<Promise<unknown>> = [];

const fabricsVanilla: Array<object> = [];
const fabricsStylesExpanded: Array<object> = [];

// set up basic color coordinating fabrics

const coordinatingFabricColors = [
  Pomegranate,
  Sunflower,
  Shadow,
  YoungPine,
  Cream,
  AbyssalBlue,
  Terrestrial,
  Cobalt,
];

coordinatingFabricColors.forEach((color) => {
  const { width, height, buffer } = generateBuffer(
    [{ color, size: 1 }],
    [{ color, size: 1 }],
  );
  const filename = `${nameToId(color.name)}.png`;
  filePromises.push(
    saveBufferToPng({
      buffer,
      width,
      height,
      scale: 2,
      filename: `build/img/${filename}`,
    }),
  );

  // cotton version
  const cottonName = `${color.name} ${color.tag} Cotton`;
  const simpleColorCotton = {
    id: nameToId(cottonName),
    name: cottonName,
    fabricType: VanillaFabricType.Cotton,
    colors: [color.tag],
    cost: 10,
    unlockLevel: 1,
    tagWeights: tagMapToWeightsList({
      ...DEFAULT_COTTON_TAGS_VANILLA,
      ...DEFAULT_PLAIN_COLOR_TAGS_VANILLA,
    }),
    texture: filename,
    baseFabric: COTTON_BASE_FABRIC,
    material: COTTON_MATERIAL_ARGS,
  };
  fabricsVanilla.push(clone(simpleColorCotton));
  simpleColorCotton.tagWeights = [
    ...simpleColorCotton.tagWeights,
    ...tagMapToWeightsList({
      ...DEFAULT_COTTON_TAGS_SE,
      ...DEFAULT_PLAIN_COLOR_TAGS_SE,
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
    unlockLevel: 1,
    tagWeights: tagMapToWeightsList({
      ...DEFAULT_WOOL_TAGS_VANILLA,
      ...DEFAULT_PLAIN_COLOR_TAGS_VANILLA,
    }),
    texture: filename,
    baseFabric: WOOL_BASE_FABRIC,
    material: WOOL_MATERIAL_ARGS,
  };
  fabricsVanilla.push(clone(simpleColorWool));
  simpleColorWool.tagWeights = [
    ...simpleColorWool.tagWeights,
    ...tagMapToWeightsList({
      ...DEFAULT_WOOL_TAGS_SE,
      ...DEFAULT_PLAIN_COLOR_TAGS_SE,
    }),
  ];
  fabricsStylesExpanded.push(simpleColorWool);
});

// the main event - the plaids :3

const TARGET_FABRIC_HEIGHT = 1024;

const plaidFabrics = [
  BuffaloCheck,
  BlackWatchTartan,
  SunflowerCreamCheck,
  CarmichaelTartan,
];

plaidFabrics.forEach((plaid) => {
  const { width, height, buffer } = generateBuffer(plaid.warp, plaid.weft);
  const filename = `${nameToId(plaid.name)}.png`;
  filePromises.push(
    saveBufferToPng({
      buffer,
      width,
      height,
      scale: 2,
      filename: `build/img/${filename}`,
    }),
  );

  const fabricScale = Math.round(TARGET_FABRIC_HEIGHT / height);

  const cottonName = `${plaid.name} Cotton`;
  const cottonPlaidVanilla = {
    id: nameToId(cottonName),
    name: cottonName,
    fabricType: VanillaFabricType.Cotton,
    colors: plaid.colors,
    cost: 12, // set this on the plaid definition? maybe?
    unlockLevel: plaid.unlockLevel || 1,
    tagWeights: tagMapToWeightsList({
      ...DEFAULT_COTTON_TAGS_VANILLA,
      ...DEFAULT_PLAID_TAGS_VANILLA,
      ...plaid.vanillaTags,
    }),
    texture: filename,
    baseFabric: COTTON_BASE_FABRIC,
    material: {
      ...COTTON_MATERIAL_ARGS,
      mainTextureScale: [fabricScale, fabricScale],
    },
  };
  const cottonPlaidSE = {
    ...cottonPlaidVanilla,
    tagWeights: [
      ...cottonPlaidVanilla.tagWeights,
      ...tagMapToWeightsList({
        ...DEFAULT_COTTON_TAGS_SE,
        ...DEFAULT_PLAID_TAGS_SE,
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
    cost: 24, // set this on the plaid definition? maybe?
    unlockLevel: plaid.unlockLevel || 1,
    tagWeights: tagMapToWeightsList({
      ...DEFAULT_WOOL_TAGS_VANILLA,
      ...DEFAULT_PLAID_TAGS_VANILLA,
      ...plaid.vanillaTags,
    }),
    texture: filename,
    baseFabric: WOOL_BASE_FABRIC,
    material: {
      ...WOOL_MATERIAL_ARGS,
      mainTextureScale: [fabricScale, fabricScale],
    },
  };
  const woolPlaidSE = {
    ...woolPlaidVanilla,
    tagWeights: [
      ...woolPlaidVanilla.tagWeights,
      ...tagMapToWeightsList({
        ...DEFAULT_WOOL_TAGS_SE,
        ...DEFAULT_PLAID_TAGS_SE,
        ...plaid.stylesExpandedTags,
      }),
    ],
  };

  fabricsVanilla.push(cottonPlaidVanilla);
  fabricsVanilla.push(woolPlaidVanilla);

  fabricsStylesExpanded.push(cottonPlaidSE);
  fabricsStylesExpanded.push(woolPlaidSE);
});

const modVanillaJson = JSON.stringify(
  {
    id: "alsciaucat-plaids",
    name: "Plaids & Coordinates - Cotton & Wool",
    author: "alsciaucat",
    version: getPackageVersion(),
    description: "A set of plaid & checked fabrics, plus their base colors",
    banner: "pack-banner.png",
    icon: "buffalo-check.png",
    fabrics: fabricsVanilla,
  },
  null,
  2,
);
const modStylesExpandedJson = JSON.stringify(
  {
    id: "alsciaucat-plaids-styles-expanded",
    name: "Plaids & Coordinates - Cotton & Wool (Styles Expanded Edition)",
    author: "alsciaucat",
    version: getPackageVersion(),
    description:
      "A set of plaid & checked fabrics, plus their base colors. Includes Styles Expanded tags.",
    banner: "pack-banner.png",
    icon: "buffalo-check.png",
    fabrics: fabricsStylesExpanded,
  },
  null,
  2,
);

// for debugging purposes - these will be added to the zip separately
writeFile("./build/mod-vanilla.json", modVanillaJson, { encoding: "utf-8" });
writeFile("./build/mod-styles-expanded.json", modStylesExpandedJson, {
  encoding: "utf-8",
});

Promise.all(filePromises).then(() => {
  const vanillaZipName = `build/alsciaucat-plaids-vanilla-${getPackageVersion()}.zip`;
  const stylesExpandedZipName = `build/alsciaucat-plaids-styles-expanded-${getPackageVersion()}.zip`;

  const vanillaZip = new AdmZip();
  const stylesExpandedZip = new AdmZip();

  vanillaZip.addLocalFolder("assets/", "");
  vanillaZip.addLocalFolder("build/img", "");
  vanillaZip.addFile("mod.json", modVanillaJson);
  vanillaZip.writeZip(vanillaZipName);

  stylesExpandedZip.addLocalFolder("assets/", "");
  stylesExpandedZip.addLocalFolder("build/img", "");
  stylesExpandedZip.addFile("mod.json", modStylesExpandedJson);
  stylesExpandedZip.writeZip(stylesExpandedZipName);
});
