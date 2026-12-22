import AdmZip from "adm-zip";
import { clone, uniq, values } from "lodash";
import { mkdirSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { rimrafSync } from "rimraf";
import { Color } from "./colors";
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
  AngleBlue,
  AutumnCheck,
  BlackWatchTartan,
  BubblegumPlaid,
  BuffaloCheck,
  CandyMadras,
  CarmichaelTartan,
  DarkPinkPlaid,
  LindsayTartan,
  MacLeodTartan,
  MarketMadras,
  MasuKoushiCheck,
  MonochromeWindowpanePlaid,
  Plaid,
  SpringTattersall,
} from "./plaids";
import { FabricTable } from "./util/FabricTable";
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

/**
 * List of promises for use later with promise.all
 * Whenever a file is created asynchronously, add it here
 */
const filePromises: Array<Promise<unknown>> = [];

const fabricsVanilla: Array<object> = [];
const fabricsStylesExpanded: Array<object> = [];

// keeps track of colors that are actually used
const coordinatingFabricColors: { [key: string]: Color } = {};

// keeps track of minimum level a color will unlock
const colorUnlockLevelMap: { [key: string]: number } = {};

/**
 * Plaid definitions (threadcount + tags)
 */
const plaidFabrics: Plaid[] = [
  BuffaloCheck,
  BlackWatchTartan,
  CarmichaelTartan,
  AutumnCheck,
  LindsayTartan,
  AngleBlue,
  SpringTattersall,
  MarketMadras,
  MonochromeWindowpanePlaid,
  MacLeodTartan,
  MasuKoushiCheck,
  BubblegumPlaid,
  CandyMadras,
  DarkPinkPlaid,
];

const fabricTable = new FabricTable();

plaidFabrics.forEach((plaid) => {
  if (!plaid.colors.length) {
    throw new Error(`Plaid color(s) not defined: ${plaid.name}`);
  }
  if (!plaid.unlockLevel) {
    console.warn(`Plaid has no unlock level set: ${plaid.name}`);
  }

  // coordinating colors

  const colors = uniq([
    ...plaid.warp.map((stripe) => stripe.color),
    ...(plaid.weft ? plaid.weft.map((stripe) => stripe.color) : []),
  ]);

  colors.forEach((color) => {
    if (color.name in colorUnlockLevelMap) {
      colorUnlockLevelMap[color.name] = Math.min(
        colorUnlockLevelMap[color.name],
        plaid.unlockLevel,
      );
    } else {
      colorUnlockLevelMap[color.name] = plaid.unlockLevel;
    }
    if (!(color.name in coordinatingFabricColors)) {
      coordinatingFabricColors[color.name] = color;
    }
  });

  // plaid image generation

  const { width, height, buffer } = generateBuffer(
    plaid.warp,
    plaid.weftSameAsWarp ? plaid.warp : plaid.weft,
  );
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

  // fabric json

  const cottonName = `${plaid.name} Cotton`;
  const cottonPlaidVanilla = {
    id: nameToId(cottonName),
    name: cottonName,
    fabricType: VanillaFabricType.Cotton,
    colors: plaid.colors,
    cost: 20,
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
      mainTextureScale: [plaid.scale, plaid.scale],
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
    cost: 30,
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
      mainTextureScale: [plaid.scale, plaid.scale],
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

  fabricTable.addFabric("plaid", cottonPlaidSE);
  fabricTable.addFabric("plaid", woolPlaidSE);
});

values(coordinatingFabricColors).forEach((color) => {
  // cotton version
  const cottonName = `${color.name} ${color.tag} Cotton`;
  const unlockLevel = colorUnlockLevelMap[color.name] || 0;
  if (!unlockLevel) {
    console.error(`Color unlock level not set - is this used? ${color.name}`);
  }

  const simpleColorCotton = {
    id: nameToId(cottonName),
    name: cottonName,
    fabricType: VanillaFabricType.Cotton,
    colors: [color.tag],
    cost: 10,
    unlockLevel,
    tagWeights: tagMapToWeightsList({
      ...DEFAULT_COTTON_TAGS_VANILLA,
      ...DEFAULT_PLAIN_COLOR_TAGS_VANILLA,
      ...color.vanillaTags,
    }),
    baseFabric: COTTON_BASE_FABRIC,
    material: { ...COTTON_MATERIAL_ARGS, color: color.code },
  };
  fabricsVanilla.push(clone(simpleColorCotton));
  simpleColorCotton.tagWeights = [
    ...simpleColorCotton.tagWeights,
    ...tagMapToWeightsList({
      ...DEFAULT_COTTON_TAGS_SE,
      ...DEFAULT_PLAIN_COLOR_TAGS_SE,
      ...color.stylesExpandedTags,
    }),
  ];
  fabricsStylesExpanded.push(simpleColorCotton);
  fabricTable.addFabric("color", simpleColorCotton);

  // wool version
  const woolName = `${color.name} ${color.tag} Wool`;
  const simpleColorWool = {
    id: nameToId(woolName),
    name: woolName,
    fabricType: VanillaFabricType.Wool,
    colors: [color.tag],
    cost: 15,
    unlockLevel,
    tagWeights: tagMapToWeightsList({
      ...DEFAULT_WOOL_TAGS_VANILLA,
      ...DEFAULT_PLAIN_COLOR_TAGS_VANILLA,
      ...color.vanillaTags,
    }),
    baseFabric: WOOL_BASE_FABRIC,
    material: { ...WOOL_MATERIAL_ARGS, color: color.code },
  };
  fabricsVanilla.push(clone(simpleColorWool));
  simpleColorWool.tagWeights = [
    ...simpleColorWool.tagWeights,
    ...tagMapToWeightsList({
      ...DEFAULT_WOOL_TAGS_SE,
      ...DEFAULT_PLAIN_COLOR_TAGS_SE,
      ...color.stylesExpandedTags,
    }),
  ];
  fabricsStylesExpanded.push(simpleColorWool);
  fabricTable.addFabric("color", simpleColorWool);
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

// BBCode table for adding to nexus mod description
writeFile("./build/fabric-table.txt", fabricTable.getBBCodeTable(), {
  encoding: "utf-8",
});

// for debugging purposes - these will be added to the zip separately
writeFile("./build/mod-vanilla.json", modVanillaJson, { encoding: "utf-8" });
writeFile("./build/mod-styles-expanded.json", modStylesExpandedJson, {
  encoding: "utf-8",
});

// wait for all files to be done writing before zipping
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
