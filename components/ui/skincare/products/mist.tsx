import type { Shape } from "@/types/skincare";
import { Ridges, roundedRect } from "./geometry";

export const mist: Shape = {
  body: "M62 154 Q62 130 86 128 L114 128 Q138 130 138 154 L138 272 Q138 286 124 286 L76 286 Q62 286 62 272 Z",
  box: { x: 62, y: 128, w: 76, h: 158 },
  print: { x: 62, y: 178, w: 76, h: 78 },
  tube: true,
  fill: 168,
  cap: (id) => (
    <>
      <path d={roundedRect(82, 110, 36, 22, 3)} fill={`url(#${id}-cap)`} />
      <Ridges x={82} y={110} w={36} h={22} step={2.2} />
      <path d={roundedRect(86, 82, 28, 30, 6)} fill={`url(#${id}-cap)`} />
      <path d={roundedRect(86, 82, 28, 30, 6)} fill={`url(#${id}-capv)`} />
      <circle cx="111" cy="94" r="2.2" fill="#000" opacity="0.45" />
    </>
  ),
};
