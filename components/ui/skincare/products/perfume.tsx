import type { Shape } from "@/types/skincare";
import { roundedRect } from "./geometry";

export const perfume: Shape = {
  body: "M58 166 H142 Q154 166 156 178 L158 270 Q158 286 142 286 H58 Q42 286 42 270 L44 178 Q46 166 58 166 Z",
  box: { x: 42, y: 166, w: 116, h: 120 },
  print: { x: 66, y: 204, w: 68, h: 44 },
  fill: 178,
  cap: (id) => (
    <>
      <rect x="88" y="150" width="24" height="18" fill={`url(#${id}-cap)`} />
      <path d={roundedRect(70, 96, 60, 56, 4)} fill={`url(#${id}-cap)`} />
      <path d={roundedRect(70, 96, 60, 56, 4)} fill={`url(#${id}-capv)`} />
      <path d="M72 97.5 H128" stroke="#fff" strokeOpacity="0.8" />
    </>
  ),
};
