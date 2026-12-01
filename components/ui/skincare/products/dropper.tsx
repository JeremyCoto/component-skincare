import type { Shape } from "@/types/skincare";
import { Ridges, roundedRect } from "./geometry";

export const dropper: Shape = {
  body: "M64 170 Q64 152 86 150 L86 140 L114 140 L114 150 Q136 152 136 170 L136 272 Q136 286 122 286 L78 286 Q64 286 64 272 Z",
  box: { x: 64, y: 140, w: 72, h: 146 },
  print: { x: 64, y: 192, w: 72, h: 70, paper: true },
  fill: 168,
  cap: (id) => (
    <>
      <path d="M86 118 V86 Q86 62 100 62 Q114 62 114 86 V118 Z" fill={`url(#${id}-bulb)`} />
      <path
        d="M91 74 Q93 66 100 65"
        stroke="#fff"
        strokeOpacity="0.4"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path d={roundedRect(80, 114, 40, 28, 3)} fill={`url(#${id}-cap)`} />
      <Ridges x={80} y={114} w={40} h={28} step={2} />
      <path d={roundedRect(80, 114, 40, 28, 3)} fill={`url(#${id}-capv)`} />
    </>
  ),
};
