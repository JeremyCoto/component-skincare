import type { Shape } from "@/types/skincare";
import { roundedRect } from "./geometry";

export const stick: Shape = {
  body: roundedRect(81, 224, 38, 62, 4),
  box: { x: 81, y: 224, w: 38, h: 62 },
  print: { x: 81, y: 236, w: 38, h: 38 },
  cap: (id) => (
    <>
      <path d={roundedRect(81, 168, 38, 58, 5)} fill={`url(#${id}-cap)`} />
      <path d={roundedRect(81, 168, 38, 58, 5)} fill={`url(#${id}-capv)`} />
      <rect x="81" y="222" width="38" height="2.5" fill="#000" opacity="0.3" />
    </>
  ),
};
