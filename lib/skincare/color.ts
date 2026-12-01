export type RGB = readonly [number, number, number];

export const WHITE: RGB = [255, 255, 255];

export const hexRgb = (hex: string): RGB => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];

export const mixRgb = (from: RGB, to: RGB, t: number): RGB => [
  from[0] + (to[0] - from[0]) * t,
  from[1] + (to[1] - from[1]) * t,
  from[2] + (to[2] - from[2]) * t,
];

/** Color CSS con el brillo multiplicado por `gain` y limitado a 0–255. */
export const toCss = (color: RGB, gain = 1, alpha = 1) =>
  `rgba(${color.map((channel) => Math.round(Math.min(255, Math.max(0, channel * gain)))).join(",")},${alpha})`;

export const luminance = (color: RGB) => color[0] * 0.3 + color[1] * 0.59 + color[2] * 0.11;
