// tabby: 1x1
// twill: 2x1 (weft-faced) or 2x2 (balanced)

type Coordinate = {
  x: number; // which weft thread width-wise
  y: number; // which warp thread height-wise
};

// sideways from loom view
// warp: -
// weft: |

// 1x1 tabby
// - | - | - |
// | - | - | -
// - | - | - |
// | - | - | -
export const isWarpTabby = ({ x, y }: Coordinate) => {
  return (x + y) % 2 === 0;
};

// 2x1 twill "weft-faced"
// - | | - | | - | |
// | | - | | - | | -
// | - | | - | | - |
// - | | - | | - | |
// | | - | | - | | -
// | - | | - | | - |
export const isWarpTwill2_1 = ({ x, y }: Coordinate) => {
  return (x + y) % 3 === 0;
};

// 2x2 twill "balanced"
// - - | | - - | |
// - | | - - | | -
// | | - - | | - -
// | - - | | - - |
// - - | | - - | |
// - | | - - | | -
// | | - - | | - -
// | - - | | - - |
export const isWarpTwill2_2 = ({ x, y }: Coordinate) => {
  const n = (x + y) % 4;
  return n === 0 || n === 1;
};
