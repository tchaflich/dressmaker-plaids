import { VanillaFabricTag } from "./fabricTags";

export enum VanillaFabricType {
  Burlap = "Burlap",
  Cotton = "Cotton",
  Lace = "Lace",
  Linen = "Linen",
  Sequin = "Sequin",
  Silk = "Silk",
  Velvet = "Velvet",
  Wool = "Wool",
}

type DefaultTagsVanilla = Partial<Map<VanillaFabricTag, number>>;
type DefaultTagsStylesExtended = Partial<Map<VanillaFabricTag, number>>;

type FabricDefaultOptionsVanilla = {
  fabricType: VanillaFabricType;
  cost: number;
  unlockLevel: number;
  defaultTagsVanilla: DefaultTagsVanilla;
  defaultTagsStylesExtended: DefaultTagsStylesExtended;
};
