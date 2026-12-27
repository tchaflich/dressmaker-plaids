import { Color } from "../colors";
import {
  PatternType,
  VanillaColorTag,
  VanillaFabricType,
} from "../fabricsReference";
import { Plaid } from "../plaids";
import { getDefaultTags } from "./getDefaultTags";
import { nameToId } from "./nameToId";
import { tagMapToWeightsList, TagWeightsItem } from "./tagMapToWeightsList";

export type FabricMaterialProperties = {
  /**
   * @example "$defaultFabricShader"
   */
  shader: string;

  /**
   * mysterious things live in here
   */
  floats: object;

  mainTextureScale: [number, number];
  color: string;
};

// modloader json version
export type ModloaderFabricJSON = {
  id: string;
  name: string;
  fabricType: VanillaFabricType;
  cost: number;
  unlockLevel: number;
  texture?: string;
  baseFabric: string;
  colors: VanillaColorTag[];
  tagWeights: TagWeightsItem[];
  material: FabricMaterialProperties;
};

// not set = get all
export type Filter = {
  fabricType?: VanillaFabricType;
  patternType?: PatternType;
  includeStylesExpanded: boolean;
};

export class FabricTable {
  // store all SE stuff and strip it later for vanilla version
  private fabrics: ModloaderFabricJSON[] = [];

  public static readonly BASE_FABRICS: { [key: string]: string } = {
    [VanillaFabricType.Wool]: "WhiteWool",
    [VanillaFabricType.Cotton]: "CottonWhite",
  };

  public static readonly BASE_MATERIAL_ARGS: Partial<
    Record<VanillaFabricType, FabricMaterialProperties>
  > = {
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

  public addPlaid(plaid: Plaid, texture: string) {
    plaid.fabrics.forEach((fabricType) => {
      const { vanillaTags, stylesExpandedTags } = getDefaultTags(
        fabricType,
        PatternType.Plaid,
      );

      const name = `${plaid.name} ${fabricType}`;
      const id = nameToId(name);
      this.fabrics.push({
        id,
        name,
        fabricType,
        cost: 20,
        colors: plaid.colors,
        texture,
        unlockLevel: plaid.unlockLevel || 1,
        tagWeights: tagMapToWeightsList({
          ...vanillaTags,
          ...stylesExpandedTags,
          ...plaid.vanillaTags,
          ...plaid.stylesExpandedTags,
        }),
        baseFabric: FabricTable.BASE_FABRICS[fabricType],
        material: {
          ...FabricTable.BASE_MATERIAL_ARGS[fabricType],
          mainTextureScale: [plaid.scale, plaid.scale],
        },
      });
    });
  }

  public addColor(
    color: Color,
    unlockLevel: number,
    fabricType: VanillaFabricType,
  ) {
    const { vanillaTags, stylesExpandedTags } = getDefaultTags(
      fabricType,
      PatternType.Solid,
    );

    const name = `${color.name} ${color.tag} ${fabricType}`;

    this.fabrics.push({
      id: nameToId(name),
      name: name,
      colors: [color.tag],
      fabricType,
      cost: 10,
      unlockLevel: unlockLevel,
      tagWeights: tagMapToWeightsList({
        ...vanillaTags,
        ...stylesExpandedTags,
        ...color.vanillaTags,
        ...color.stylesExpandedTags,
      }),
      baseFabric: FabricTable.BASE_FABRICS[fabricType],
      material: {
        ...FabricTable.BASE_MATERIAL_ARGS[fabricType],
        color: color.code,
      },
    });
  }

  public static determinePatternType(fabric: ModloaderFabricJSON) {
    return "texture" in fabric && fabric.texture !== undefined
      ? PatternType.Plaid
      : PatternType.Solid;
  }

  public getAllFabrics() {
    return this.fabrics;
  }

  public getFilteredFabrics(filter?: Filter) {
    if (!filter) {
      return this.getAllFabrics();
    }
    return this.getAllFabrics()
      .filter((fabric) => {
        if (filter.fabricType && fabric.fabricType !== filter.fabricType) {
          return false;
        }
        if (
          filter.patternType &&
          filter.patternType !== FabricTable.determinePatternType(fabric)
        ) {
          return false;
        }
        return true;
      })
      .map((fabric) => {
        return filter.includeStylesExpanded
          ? fabric
          : FabricTable.stripStylesExtendedTags(fabric);
      });
  }

  public static stripStylesExtendedTags(fabric: ModloaderFabricJSON) {
    return {
      ...fabric,
      tagWeights: fabric.tagWeights.filter(({ tag }) => {
        return !tag.startsWith("stylesexpanded.");
      }),
    };
  }
}
