import AdmZip from "adm-zip";
import { mkdirSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { rimrafSync } from "rimraf";
import { versions } from "./modVersions";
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
import { BBCodeTable } from "./util/BBCodeTable";
import { ColorTracker } from "./util/ColorTracker";
import { FabricTable } from "./util/FabricTable";
import { getPackageVersion } from "./util/getPackageVersion";
import { generateBuffer, saveBufferToPng } from "./util/makeImage";
import { nameToId } from "./util/nameToId";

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

const colorTracker = new ColorTracker(); // coordinating solid fabrics
const fabricTable = new FabricTable(); // for version filtering & converting to json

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

  fabricTable.addPlaid(plaid, filename);
});

colorTracker.getColors().forEach((color) => {
  if (!color.unlockLevel) {
    console.error(
      `Color unlock level zero or not set: ${color.name} ${color.fabricType}`,
    );
  }

  fabricTable.addColor(color, color.unlockLevel, color.fabricType);
});

// BBCode table for adding to nexus mod description
const bbcodeTable = new BBCodeTable();
bbcodeTable.loadFabrics(fabricTable.getAllFabrics());
writeFile("./build/fabric-table.txt", bbcodeTable.getBBCodeTable(), {
  encoding: "utf-8",
});

// wait for all image files to be done writing before zipping
Promise.all(filePromises).then(() => {
  const packageVersion = getPackageVersion();
  versions.forEach((version) => {
    const fabrics = fabricTable.getFilteredFabrics(version.filter);
    console.log(`Creating ${version.id} with ${fabrics.length} fabrics`);

    const modJSON = JSON.stringify(
      {
        // keeping same ID for different editions -
        // this means people can swap to another version without having tons of errors
        // swapping to a version with fewer fabrics will still have errors,
        // BUT you can overwrite with the more-fabrics version if they all have the same ID
        id: "alsciaucat-plaids",
        name: version.name,
        description: version.description,
        author: "alsciaucat",
        version: packageVersion,
        banner: "pack-banner.png",
        icon: "buffalo-check.png",
        fabrics: fabrics,
      },
      null,
      2,
    );

    // for debugging - archive adds it separately
    // writeFile(`./build/${version.id}.json`, modJSON);

    const archive = new AdmZip();
    const zipName = `build/${version.id}-${packageVersion}.zip`;

    archive.addLocalFolder("assets/", "");
    archive.addLocalFolder("build/img", "");
    archive.addFile("mod.json", modJSON);
    archive.writeZip(zipName);
  });
});
