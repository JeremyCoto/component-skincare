import type { Shape } from "@/types/skincare";
import { roundedRect } from "./geometry";

export const lip: Shape = {
  body: "M89 250 L85 152 Q85 144 91 143 L109 143 Q115 144 115 152 L111 250 Z",
  box: { x: 85, y: 143, w: 30, h: 107 },
  print: { x: 85, y: 166, w: 30, h: 60 },
  cap: (id) => (
    <>
      <path d="M83 128 H117 V143 H83 Z" fill={`url(#${id}-body)`} />
      {Array.from({ length: 8 }, (_, i) => (
        <line key={i} x1={85 + i * 4.2} y1="130" x2={85 + i * 4.2} y2="141" stroke="#000" strokeOpacity="0.08" />
      ))}
      <path d={roundedRect(86, 248, 28, 38, 5)} fill={`url(#${id}-cap)`} />
      <path d={roundedRect(86, 248, 28, 38, 5)} fill={`url(#${id}-capv)`} />
    </>
  ),
};
