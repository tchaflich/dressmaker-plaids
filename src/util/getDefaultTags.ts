import { merge } from "lodash";
import {
  DEFAULT_FABRIC_TYPE_TAGS,
  DEFAULT_PATTERN_TYPE_TAGS,
  DefaultTags,
  PatternType,
  VanillaFabricType,
} from "../fabricsReference";

export const getDefaultTags = (
  fabricType: VanillaFabricType,
  patternType: PatternType,
): DefaultTags => {
  return merge(
    DEFAULT_FABRIC_TYPE_TAGS[fabricType],
    DEFAULT_PATTERN_TYPE_TAGS[patternType],
  );
  // return {
  //   ...DEFAULT_FABRIC_TYPE_TAGS[fabricType],
  //   ...DEFAULT_PATTERN_TYPE_TAGS[patternType],
  // };
};
