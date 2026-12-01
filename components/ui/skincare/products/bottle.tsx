import type { Shape } from "@/types/skincare";
import { roundedRect } from "./geometry";

export const bottle: Shape = {
  body: "M62 114 Q62 86 86 82 L114 82 Q138 86 138 114 L141 268 Q141 286 122 286 L78 286 Q59 286 59 268 Z",
  box: { x: 59, y: 82, w: 82, h: 204 },
  print: { x: 59, y: 140, w: 82, h: 100, paper: true },
  fill: 110,
  cap: (id) => (
    <>
      <path d={roundedRect(78, 50, 44, 34, 6)} fill={`url(#${id}-cap)`} />
      <path d={roundedRect(78, 50, 44, 34, 6)} fill={`url(#${id}-capv)`} />
      <path d="M80 63 H120" stroke="#000" strokeOpacity="0.45" />
      <path d="M80 51.5 H120" stroke="#fff" strokeOpacity="0.4" />
    </>
  ),
};
