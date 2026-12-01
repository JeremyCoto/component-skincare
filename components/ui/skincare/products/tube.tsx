import type { Shape } from "@/types/skincare";
import { Ridges, roundedRect } from "./geometry";

const SEAL_TEETH = Array.from({ length: 19 }, (_, i) => `L${64 + i * 4} ${i % 2 ? 40 : 37.5}`).join(" ");

export const tube: Shape = {
  body: "M80 250 L67 74 Q66 60 74 58 L126 58 Q134 60 133 74 L120 250 Z",
  box: { x: 66, y: 58, w: 68, h: 192 },
  print: { x: 66, y: 104, w: 68, h: 110 },
  cap: (id) => (
    <>
      {/* Extremo plano y prensado, con los dientes de sellado */}
      <path d="M62 40 H138 V58 H62 Z" fill={`url(#${id}-body)`} />
      <path d={`M62 40 ${SEAL_TEETH} L138 40`} fill={`url(#${id}-body)`} />
      {Array.from({ length: 18 }, (_, i) => (
        <line key={i} x1={64 + i * 4.1} y1="42" x2={64 + i * 4.1} y2="56" stroke="#000" strokeOpacity="0.09" />
      ))}
      <text x="132" y="53" fontSize="3.4" textAnchor="end" fill="#000" fillOpacity="0.35">
        L2611 EXP 06/28
      </text>
      <path d={roundedRect(73, 248, 54, 38, 7)} fill={`url(#${id}-cap)`} />
      <Ridges x={73} y={256} w={54} h={28} step={2.4} />
      <path d={roundedRect(73, 248, 54, 38, 7)} fill={`url(#${id}-capv)`} />
      <path d="M75 251 H125" stroke="#000" strokeOpacity="0.2" />
    </>
  ),
};
