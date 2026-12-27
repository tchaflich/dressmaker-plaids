import { PatternType } from "../fabricsReference";
import { FabricTable, ModloaderFabricJSON } from "./FabricTable";
import { TagWeightsItem } from "./tagMapToWeightsList";

type TrackedFabric = {
  name: string;
  unlockLevel: number;
  cost: number;
  patternType: PatternType;
  tagWeights: Array<TagWeightsItem>;
};

/**
 * Utility for generating a BBCOde table of the generated fabrics
 */
export class BBCodeTable {
  private fabrics: TrackedFabric[] = [];

  public loadFabrics(fabrics: ModloaderFabricJSON[]) {
    this.fabrics = fabrics.map((fabric) => {
      return {
        ...fabric,
        patternType: FabricTable.determinePatternType(fabric),
      };
    });
  }

  private static patternTypeMap: Record<PatternType, string> = {
    [PatternType.Solid]: "Coordinating Color",
    [PatternType.Plaid]: "Patterned",
  };
  public static formatPatternType(patternType: PatternType) {
    return this.patternTypeMap[patternType];
  }

  private static unlockRank = [
    "Unknown",
    "Novice",
    "Apprentice",
    "Journeyman",
    "Respected",
    "Professional",
    "Renowned",
    "Revered",
    "Illustrious",
    "Master",
  ];
  private static unlockSubRank = ["I", "II", "III", "IV", "V"];
  public static formatUnlockLevel(unlockLevel: number) {
    if (unlockLevel > 50) {
      throw new Error("Unlock level caps at 50");
    }
    if (unlockLevel == 50) {
      return "Lv 50: Grandmaster";
    }
    const rank = Math.floor(unlockLevel / 5);
    const subRank = unlockLevel - rank * 5;

    return `Lv ${unlockLevel}: ${this.unlockRank[rank]} ${this.unlockSubRank[subRank]}`;
  }

  private static compareFabrics(a: TrackedFabric, b: TrackedFabric) {
    if (a.unlockLevel !== b.unlockLevel) {
      return a.unlockLevel < b.unlockLevel ? -1 : 1;
    }
    if (a.patternType !== b.patternType) {
      return a.patternType === "plaid" ? -1 : 1;
    }
    return a.name < b.name ? -1 : 1;
  }

  public static formatTag(tag: string, weight: number) {
    return `${tag} ${weight}`;
  }

  public getBBCodeTable() {
    return `[table][tr][th]Fabric[/th][th]Type[/th][th]Unlock Lv[/th][th]Cost[/th][th]Tags[/th][th]Styles Expanded Tags[/th][/tr]${this.fabrics
      .sort(BBCodeTable.compareFabrics)
      .map((fabric) => {
        const vanillaTags = fabric.tagWeights
          .filter(({ tag }) => !tag.startsWith("stylesexpanded."))
          .map((item) => BBCodeTable.formatTag(item.tag, item.weight))
          .join(", ");
        const stylesExpandedTags = fabric.tagWeights
          .filter(({ tag }) => tag.startsWith("stylesexpanded."))
          .map((item) =>
            BBCodeTable.formatTag(
              item.tag.replace(/^stylesexpanded\./, ""),
              item.weight,
            ),
          )
          .join(", ");
        return `[tr][td]${fabric.name}[/td][td]${BBCodeTable.formatPatternType(fabric.patternType)}[/td][td]${BBCodeTable.formatUnlockLevel(fabric.unlockLevel)}[/td][td]${fabric.cost}[/td][td]${vanillaTags || "(none)"}[/td][td]${stylesExpandedTags || "(none)"}[/td][/tr]`;
      })
      .join("")}[/table]`;
  }
}
