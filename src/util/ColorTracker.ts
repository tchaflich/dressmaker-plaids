import { uniq, values } from "lodash";
import { Color } from "../colors";
import { Plaid } from "../plaids";
import { VanillaFabricType } from "../fabricsReference";
import { nameToId } from "./nameToId";

type TrackedColor = Color & {
  unlockLevel: number;
  fabricType: VanillaFabricType;
};

/**
 * Keeps track of coordinating colors used in plaids
 * Used to generate solid-colored fabrics
 */
export class ColorTracker {
  private colors: { [key: string]: TrackedColor } = {};

  public static generateColorIndex = (
    name: string,
    fabricType: VanillaFabricType,
  ) => {
    return nameToId(`${name}-${fabricType}`);
  };

  public addPlaid(plaid: Plaid) {
    const colors = uniq([
      ...plaid.warp.map((stripe) => stripe.color),
      ...(plaid.weft ? plaid.weft.map((stripe) => stripe.color) : []),
    ]);

    plaid.fabrics.forEach((fabricType) => {
      colors.forEach((color) => {
        const colorIndex = ColorTracker.generateColorIndex(
          color.name,
          fabricType,
        );
        if (!(colorIndex in this.colors)) {
          this.colors[colorIndex] = {
            ...color,
            unlockLevel: plaid.unlockLevel,
            fabricType,
          };
        } else {
          this.colors[colorIndex].unlockLevel = Math.min(
            this.colors[colorIndex].unlockLevel,
            plaid.unlockLevel,
          );
        }
      });
    });
  }

  public getColors() {
    return values(this.colors);
  }
}
