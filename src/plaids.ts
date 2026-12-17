import { Color, Pomegranate, Shadow } from "./colors";
import { VanillaFabricTags } from "./fabrics";

type PlaidStripe = {
  size: number;
  color: Color;
};

type Plaid = {
  warp: Array<PlaidStripe>; // longways (left-right on the roll)
  weft: Array<PlaidStripe>; // shortways (top-bottom on the roll)
  tags?: Partial<Record<VanillaFabricTags, number>>;
};

export const BuffaloCheck: Plaid = {
  warp: [
    { size: 24, color: Pomegranate },
    { size: 24, color: Shadow },
  ],
  weft: [
    { size: 24, color: Pomegranate },
    { size: 24, color: Shadow },
  ],
  tags: {
    [VanillaFabricTags.Workwear]: 80,
    [VanillaFabricTags.Simple]: 65,
  },
};
