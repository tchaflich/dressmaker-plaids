import { StylesExtendedFabricTag, VanillaFabricTag } from "../fabricsReference";

type TagMap = Partial<
  Record<VanillaFabricTag | StylesExtendedFabricTag, number>
>;
type TagWeightsList = Array<{
  tag: VanillaFabricTag | StylesExtendedFabricTag;
  weight: number;
}>;

export const tagMapToWeightsList = (tagMap: TagMap): TagWeightsList => {
  const tagWeightsList: TagWeightsList = [];
  for (let key in tagMap) {
    const tag = key as VanillaFabricTag | StylesExtendedFabricTag;
    if (tagMap[tag]) {
      tagWeightsList.push({ tag: tag, weight: tagMap[tag] });
    }
  }
  return tagWeightsList;
};
