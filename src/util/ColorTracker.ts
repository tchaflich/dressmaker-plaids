import { uniq, values } from "lodash";
import { Color } from "../colors";
import { Plaid } from "../plaids";

type TrackedColor = Color & {
  unlockLevel: number;
};

/**
 * Keeps track of coordinating colors used in plaids
 * Used to generate solid-colored fabrics
 */
export class ColorTracker {
  // indexed by color name
  private colors: { [key: string]: TrackedColor } = {};

  public addPlaid(plaid: Plaid) {
    const colors = uniq([
      ...plaid.warp.map((stripe) => stripe.color),
      ...(plaid.weft ? plaid.weft.map((stripe) => stripe.color) : []),
    ]);

    colors.forEach((color) => {
      if (!(color.name in this.colors)) {
        this.colors[color.name] = {
          ...color,
          unlockLevel: plaid.unlockLevel,
        };
      } else {
        this.colors[color.name].unlockLevel = Math.min(
          this.colors[color.name].unlockLevel,
          plaid.unlockLevel,
        );
      }
    });
  }

  public getColors() {
    return values(this.colors);
  }
}
