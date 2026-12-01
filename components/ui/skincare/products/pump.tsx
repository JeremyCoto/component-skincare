import type { Shape } from "@/types/skincare";
import { Ridges, roundedRect } from "./geometry";

export const pump: Shape = {
  body: "M58 136 Q58 110 84 108 L116 108 Q142 110 142 136 L142 272 Q142 286 128 286 L72 286 Q58 286 58 272 Z",
  box: { x: 58, y: 108, w: 84, h: 178 },
  print: { x: 58, y: 160, w: 84, h: 90 },
  tube: true,
  fill: 132,
  cap: (id) => (
    <>
      <rect x="95.5" y="60" width="9" height="32" fill={`url(#${id}-cap)`} />
      <path d="M82 50 H126 Q132 50 132 55 V64 H78 V55 Q78 50 82 50 Z" fill={`url(#${id}-cap)`} />
      <path d="M126 53 H153 Q157 53 157 56.5 V60 H126 Z" fill={`url(#${id}-cap)`} />
      <path d="M80 51.5 H128" stroke="#fff" strokeOpacity="0.7" />
      <path d={roundedRect(80, 88, 40, 22, 3)} fill={`url(#${id}-cap)`} />
      <Ridges x={80} y={88} w={40} h={22} step={2.2} />
      <path d={roundedRect(80, 88, 40, 22, 3)} fill={`url(#${id}-capv)`} />
    </>
  ),
};
