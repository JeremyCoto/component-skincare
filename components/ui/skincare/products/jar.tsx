import type { Shape } from "@/types/skincare";
import { Ridges, roundedRect } from "./geometry";

export const jar: Shape = {
  body: "M42 208 H158 Q162 208 162 214 V276 Q162 286 150 286 H50 Q38 286 38 276 V214 Q38 208 42 208 Z",
  box: { x: 38, y: 208, w: 124, h: 78 },
  print: { x: 38, y: 226, w: 124, h: 46 },
  cap: (id) => (
    <>
      <path d={roundedRect(36, 172, 128, 38, 6)} fill={`url(#${id}-cap)`} />
      <Ridges x={36} y={178} w={128} h={30} step={2.2} />
      <path d={roundedRect(36, 172, 128, 38, 6)} fill={`url(#${id}-capv)`} />
      <path d="M42 173.2 H158" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.2" />
      <rect x="38" y="208" width="124" height="3" fill="#000" opacity="0.22" />
    </>
  ),
};
