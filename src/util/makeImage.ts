import { PlaidStripe, WeavePattern } from "../plaids";
import { parseRGB, RGB } from "./parseRGB";
import sharp from "sharp";
import { isWarpTabby, isWarpTwill2_2, isWarpTwill2_1 } from "./patternWeave";
import { clamp } from "lodash";

// WARP threads go left-right for the full width - adding warp adds height
// WEFT threads go top-bottom for the full height - adding weft adds width
// buffer goes L->R T->B (index = y * width + x)

export const generateBuffer = (
  warp: PlaidStripe[],
  weft: PlaidStripe[],
  weavePattern?: WeavePattern,
) => {
  const height = warp.reduce((prev, curr) => {
    return prev + curr.size;
  }, 0);
  const width = weft.reduce((prev, curr) => {
    return prev + curr.size;
  }, 0);

  const warpThreads: Array<RGB> = warp.reduce((prev, curr) => {
    return [...prev, ...new Array(curr.size).fill(parseRGB(curr.color.code))];
  }, [] as RGB[]);
  const weftThreads: Array<RGB> = weft.reduce((prev, curr) => {
    return [...prev, ...new Array(curr.size).fill(parseRGB(curr.color.code))];
  }, [] as RGB[]);

  // using 3 channels (RGB) since none of these use alpha
  const buffer = new Uint8Array(width * height * 3);

  let isWarpFunction = isWarpTabby;
  if (weavePattern === WeavePattern.Twill2_1) {
    isWarpFunction = isWarpTwill2_1;
  } else if (weavePattern === WeavePattern.Twill2_2) {
    isWarpFunction = isWarpTwill2_2;
  }

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const isWarp = isWarpFunction({ x, y });
      const index = (y * width + x) * 3;
      const { red, green, blue } = isWarp ? warpThreads[y] : weftThreads[x];
      buffer[index] = red;
      buffer[index + 1] = green;
      buffer[index + 2] = blue;
    }
  }

  return { buffer, width, height };
};

export type PostProcessing = {
  blurStrength: number; // 0 is none, 5 is a little, 100 is a lot
};

type BufferToPngArgs = {
  buffer: Uint8Array;
  width: number;
  height: number;
  filename: string;
  postProcessing?: Partial<PostProcessing>;
};
export const saveBufferToPng = async ({
  buffer,
  width,
  height,
  filename,
  postProcessing,
}: BufferToPngArgs) => {
  const img = sharp(buffer, {
    raw: {
      width,
      height,
      channels: 3,
    },
  });

  if (postProcessing?.blurStrength) {
    const sigma = postProcessing.blurStrength / 100;

    img.blur({
      sigma: clamp(sigma, 0.3, 2),
      minAmplitude: 0.5,
    });
  }

  return img.png().toFile(filename);
};
