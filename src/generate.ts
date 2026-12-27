import AdmZip from "adm-zip";
import { mkdirSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { rimrafSync } from "rimraf";
import {
  BASE_FABRIC,
  BASE_MATERIAL_ARGS,
  PatternType,
} from "./fabricsReference";
import {
  AfternoonTeaPlaid,
  AngleBlueTartan,
  AutumnCheck,
  BiscuitPlaid,
  BlackWatchTartan,
  BlueberryPlaid,
  BubblegumPlaid,
  BuffaloCheck,
  CandyMadras,
  CarmichaelTartan,
  DarkPinkPlaid,
  DustyVioletGingham,
  HollyTattersall,
  LindsayTartan,
  MacLeodTartan,
  MarketMadras,
  MasuKoushiCheck,
  MonochromeWindowpanePlaid,
  OatberryPlaid,
  Plaid,
  PunkPlaid,
  RoyalStewartDress,
  SpringTattersall,
} from "./plaids";
import { ColorTracker } from "./util/ColorTracker";
import { FabricTable } from "./util/FabricTable";
import { getDefaultTags } from "./util/getDefaultTags";
import { getPackageVersion } from "./util/getPackageVersion";
import { generateBuffer, saveBufferToPng } from "./util/makeImage";
import { nameToId } from "./util/nameToId";
import { tagMapToWeightsList } from "./util/tagMapToWeightsList";

// -------------------------------
// big questions:
// do the tags have the same code for internationalized versions?
// how do I make a texture map? do I have to?
// -------------------------------

rimrafSync("build");
mkdirSync("build");
mkdirSync("build/img");

/**
 * List of promises for use later with promise.all
 * Whenever a file for the zip archive is created asynchronously, add it here
 * Files that aren't zipped don't need to be added
 */
const filePromises: Array<Promise<unknown>> = [];

const fabricsVanilla: Array<object> = [];
const fabricsStylesExpanded: Array<object> = [];

const plaidFabrics: Plaid[] = [
  BuffaloCheck,
  BlackWatchTartan,
  CarmichaelTartan,
  AutumnCheck,
  LindsayTartan,
  AngleBlueTartan,
  SpringTattersall,
  MarketMadras,
  MonochromeWindowpanePlaid,
  MacLeodTartan,
  MasuKoushiCheck,
  BubblegumPlaid,
  CandyMadras,
  DarkPinkPlaid,
  HollyTattersall,
  BlueberryPlaid,
  OatberryPlaid,
  PunkPlaid,
  DustyVioletGingham,
  RoyalStewartDress,
  AfternoonTeaPlaid,
  BiscuitPlaid,
];

const fabricTable = new FabricTable(); // for updating bbcode
const colorTracker = new ColorTracker(); // coordinating solid fabrics

plaidFabrics.forEach((plaid) => {
  if (!plaid.colors.length) {
    throw new Error(`Plaid color(s) not defined: ${plaid.name}`);
  }
  if (!plaid.unlockLevel) {
    console.warn(`Plaid unlock level zero or not set: ${plaid.name}`);
  }
  if (!plaid.fabrics.length) {
    throw new Error(`Plaid has no defined fabric(s): ${plaid.name}`);
  }

  colorTracker.addPlaid(plaid);

  // plaid image generation

  const { width, height, buffer } = generateBuffer(
    plaid.warp,
    plaid.weftSameAsWarp ? plaid.warp : plaid.weft,
    plaid.weavePattern,
  );
  const filename = `${nameToId(plaid.name)}.png`;
  filePromises.push(
    saveBufferToPng({
      buffer,
      width,
      height,
      filename: `build/img/${filename}`,
      postProcessing: plaid.postProcessing,
    }),
  );

  // fabric json

  plaid.fabrics.forEach((fabricType) => {
    const name = `${plaid.name} ${fabricType}`;
    const { vanillaTags, stylesExpandedTags } = getDefaultTags(
      fabricType,
      PatternType.Plaid,
    );

    const vanillaPlaidJSON = {
      id: nameToId(name),
      name,
      fabricType,
      colors: plaid.colors,
      cost: 20,
      unlockLevel: plaid.unlockLevel || 1,
      tagWeights: tagMapToWeightsList({
        ...vanillaTags,
        ...plaid.vanillaTags,
      }),
      texture: filename,
      baseFabric: BASE_FABRIC[fabricType],
      material: {
        ...BASE_MATERIAL_ARGS[fabricType],
        mainTextureScale: [plaid.scale, plaid.scale],
      },
    };

    const stylesExpandedFabricJSON = {
      ...vanillaPlaidJSON,
      tagWeights: [
        ...vanillaPlaidJSON.tagWeights,
        ...tagMapToWeightsList({
          ...stylesExpandedTags,
          ...plaid.stylesExpandedTags,
        }),
      ],
    };

    fabricsVanilla.push(vanillaPlaidJSON);
    fabricsStylesExpanded.push(stylesExpandedFabricJSON);
    fabricTable.addFabric(PatternType.Plaid, stylesExpandedFabricJSON);
  });
});

colorTracker.getColors().forEach((color) => {
  // "Sunflower Yellow Cotton"
  const name = `${color.name} ${color.tag} ${color.fabricType}`;

  if (!color.unlockLevel) {
    console.error(`Color unlock level zero or not set: ${name}`);
  }

  const { vanillaTags, stylesExpandedTags } = getDefaultTags(
    color.fabricType,
    PatternType.Solid,
  );

  const vanillaSolidJSON = {
    id: nameToId(name),
    name: name,
    fabricType: color.fabricType,
    colors: [color.tag],
    cost: 10,
    unlockLevel: color.unlockLevel,
    tagWeights: tagMapToWeightsList({
      ...vanillaTags,
      ...color.vanillaTags,
    }),
    baseFabric: BASE_FABRIC[color.fabricType],
    material: { ...BASE_MATERIAL_ARGS[color.fabricType], color: color.code },
  };

  const stylesExpandedSolidJSON = {
    ...vanillaSolidJSON,
    tagWeights: [
      ...vanillaSolidJSON.tagWeights,
      ...tagMapToWeightsList({
        ...stylesExpandedTags,
        ...color.stylesExpandedTags,
      }),
    ],
  };

  fabricsVanilla.push(vanillaSolidJSON);
  fabricsStylesExpanded.push(stylesExpandedSolidJSON);
  fabricTable.addFabric(PatternType.Solid, stylesExpandedSolidJSON);
});

const modVanillaJSON = JSON.stringify(
  {
    id: "alsciaucat-plaids",
    name: "Alsciaucat's Plaids",
    author: "alsciaucat",
    version: getPackageVersion(),
    description: "A set of plaid fabrics, plus their coordinating solid colors",
    banner: "pack-banner.png",
    icon: "buffalo-check.png",
    fabrics: fabricsVanilla,
  },
  null,
  2,
);
const modStylesExpandedJSON = JSON.stringify(
  {
    id: "alsciaucat-plaids-styles-expanded",
    name: "Alsciaucat's Plaids (Styles Expanded Edition)",
    author: "alsciaucat",
    version: getPackageVersion(),
    description:
      "A set of plaid fabrics, plus their coordinating solid colors. Includes Styles Expanded tags.",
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
writeFile("./build/mod-vanilla.json", modVanillaJSON, { encoding: "utf-8" });
writeFile("./build/mod-styles-expanded.json", modStylesExpandedJSON, {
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
  vanillaZip.addFile("mod.json", modVanillaJSON);
  vanillaZip.writeZip(vanillaZipName);

  stylesExpandedZip.addLocalFolder("assets/", "");
  stylesExpandedZip.addLocalFolder("build/img", "");
  stylesExpandedZip.addFile("mod.json", modStylesExpandedJSON);
  stylesExpandedZip.writeZip(stylesExpandedZipName);
});
