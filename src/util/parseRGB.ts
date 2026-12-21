// [0-255]
export type RGB = {
  red: number;
  green: number;
  blue: number;
};

export const parseRGB = (str: string): RGB => {
  if (/^#[0-9a-f]{6}/i.test(str)) {
    return {
      red: parseInt(str.substring(1, 3), 16),
      green: parseInt(str.substring(3, 5), 16),
      blue: parseInt(str.substring(5, 7), 16),
    };
  }
  throw new Error(`String "${str}" did not match any known color format`);
};
