import type { Kind, Shape } from "@/types/skincare";
import { bottle } from "./bottle";
import { dropper } from "./dropper";
import { jar } from "./jar";
import { lip } from "./lip";
import { mist } from "./mist";
import { perfume } from "./perfume";
import { pump } from "./pump";
import { stick } from "./stick";
import { tube } from "./tube";

export const SHAPES: Record<Kind, Shape> = { jar, tube, pump, dropper, perfume, mist, bottle, lip, stick };

/** Borde superior y ancho de cada envase con su tapa, para ampliar los pequeños en la página. */
const EXTENT: Record<Kind, { top: number; w: number }> = {
  jar: { top: 172, w: 128 },
  tube: { top: 37, w: 76 },
  pump: { top: 50, w: 101 },
  dropper: { top: 60, w: 72 },
  perfume: { top: 96, w: 116 },
  mist: { top: 80, w: 76 },
  bottle: { top: 48, w: 84 },
  stick: { top: 166, w: 38 },
  lip: { top: 128, w: 34 },
};

const MAX_ZOOM = 2.2;

export const pageZoom = (kind: Kind) => Math.min(MAX_ZOOM, 262 / (290 - EXTENT[kind].top), 190 / EXTENT[kind].w);
