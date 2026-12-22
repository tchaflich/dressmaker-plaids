import { TagWeightsItem } from "./tagMapToWeightsList";

type FabricType = "color" | "plaid";
type Fabric = {
  name: string;
  unlockLevel: number;
  cost: number;
  type: FabricType;
  tagWeights: Array<TagWeightsItem>;
};

/**
 * Utility for generating a BBCOde table of the generated fabrics
 */
export class FabricTable {
  constructor() {
    // nothing
  }
  private fabrics: Fabric[] = [];

  public addFabric(type: FabricType, specs: Omit<Fabric, "type">) {
    this.fabrics.push({
      ...specs,
      type,
    });
  }

  private static fabricTypeMap: Record<FabricType, string> = {
    color: "Coordinating Color",
    plaid: "Patterned",
  };
  public static formatFabricType(type: FabricType) {
    return this.fabricTypeMap[type];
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

  private static compareFabrics(a: Fabric, b: Fabric) {
    if (a.unlockLevel !== b.unlockLevel) {
      return a.unlockLevel < b.unlockLevel ? -1 : 1;
    }
    if (a.type !== b.type) {
      return a.type === "plaid" ? -1 : 1;
    }
    return a.name < b.name ? -1 : 1;
  }

  public static formatTag(tag: string, weight: number) {
    return `${tag} ${weight}`;
  }

  public getBBCodeTable() {
    return `[table][tr][th]Fabric[/th][th]Type[/th][th]Unlock Lv[/th][th]Cost[/th][th]Tags[/th][th]Styles Expanded Tags[/th][/tr]${this.fabrics
      .sort(FabricTable.compareFabrics)
      .map((fabric) => {
        const vanillaTags = fabric.tagWeights
          .filter(({ tag }) => !tag.startsWith("stylesexpanded."))
          .map((item) => FabricTable.formatTag(item.tag, item.weight))
          .join(", ");
        const stylesExpandedTags = fabric.tagWeights
          .filter(({ tag }) => tag.startsWith("stylesexpanded."))
          .map((item) =>
            FabricTable.formatTag(
              item.tag.replace(/^stylesexpanded\./, ""),
              item.weight,
            ),
          )
          .join(", ");
        return `[tr][td]${fabric.name}[/td][td]${FabricTable.formatFabricType(fabric.type)}[/td][td]${FabricTable.formatUnlockLevel(fabric.unlockLevel)}[/td][td]${fabric.cost}[/td][td]${vanillaTags || "(none)"}[/td][td]${stylesExpandedTags || "(none)"}[/td][/tr]`;
      })
      .join("")}[/table]`;
  }
}
