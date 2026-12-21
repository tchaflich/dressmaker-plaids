import { sample } from "lodash";
import {
  Cobalt,
  Color,
  Cream,
  Pomegranate,
  Pumpkin,
  Sunflower,
  Terrestrial,
} from "../colors";
import { PlaidStripe } from "../plaids";

const generateMadras = (colors: Color[], targetSize: number) => {
  const warp: PlaidStripe[] = [];
  const weft: PlaidStripe[] = [];

  let currentWarpSize = 0;
  while (currentWarpSize < targetSize) {
    const whichColor = sample(colors) as Color;
    if (whichColor.code === warp[warp.length - 1]?.color.code) {
      continue;
    }
    const howBig = Math.round(Math.random() * 10) * 2 + 2;
    warp.push({ size: howBig, color: whichColor });
    currentWarpSize += howBig;
  }
  let currentWeftSize = 0;
  while (currentWeftSize < targetSize) {
    const whichColor = sample(colors) as Color;
    if (whichColor.code === weft[weft.length - 1]?.color.code) {
      continue;
    }
    const howBig = Math.round(Math.random() * 10) * 2 + 2;
    weft.push({ size: howBig, color: whichColor });
    currentWeftSize += howBig;
  }

  if (currentWarpSize < currentWeftSize) {
    warp.push({
      size: currentWeftSize - currentWarpSize,
      color: sample(colors) as Color,
    });
  } else if (currentWeftSize < currentWarpSize) {
    weft.push({
      size: currentWarpSize - currentWeftSize,
      color: sample(colors) as Color,
    });
  }

  console.log({
    warp,
    weft,
  });

  const warpPasta = warp
    .map(
      (stripe) =>
        `{size: ${stripe.size}, color: ${stripe.color.name.replace(/ /g, "")}},`,
    )
    .join("");
  const weftPasta = weft
    .map(
      (stripe) =>
        `{size: ${stripe.size}, color: ${stripe.color.name.replace(/ /g, "")}},`,
    )
    .join("");

  console.log({
    warp: warpPasta,
    weft: weftPasta,
  });
};

generateMadras(
  [
    Sunflower,
    Sunflower,
    Sunflower,
    Sunflower,
    Sunflower,
    Cream,
    Cream,
    Cream,
    Cream,
    Cream,
    Pomegranate,
    Pomegranate,
    Pomegranate,
    Pomegranate,
    Pumpkin,
    Pumpkin,
    Terrestrial,
    Cobalt,
  ],
  300,
);
