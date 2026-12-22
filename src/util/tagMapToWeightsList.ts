import { StylesExpandedFabricTag, VanillaFabricTag } from "../fabricsReference";

export type TagMap = Partial<
  Record<VanillaFabricTag | StylesExpandedFabricTag, number>
>;
export type TagWeightsItem = {
  tag: VanillaFabricTag | StylesExpandedFabricTag;
  weight: number;
};

const SELeader = "stylesexpanded.";
const compareSection = (a: TagWeightsItem, b: TagWeightsItem): number => {
  if (a.tag.startsWith(SELeader) && !b.tag.startsWith(SELeader)) {
    return 1;
  }
  if (b.tag.startsWith(SELeader) && !a.tag.startsWith(SELeader)) {
    return -1;
  }
  return 0;
};

export const tagMapToWeightsList = (tagMap: TagMap): TagWeightsItem[] => {
  const tagWeightsList: TagWeightsItem[] = [];
  for (const key in tagMap) {
    const tag = key as VanillaFabricTag | StylesExpandedFabricTag;
    if (tagMap[tag]) {
      tagWeightsList.push({ tag: tag, weight: tagMap[tag] });
    }
  }

  // return ordered first by section (vanilla/SE), then alphabetically
  return tagWeightsList.sort((a, b) => {
    const sectionVerdict = compareSection(a, b);
    if (sectionVerdict) {
      return sectionVerdict;
    }
    return a.tag.localeCompare(b.tag);
  });
};
