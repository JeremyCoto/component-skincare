"use client";

import type { PointerEvent } from "react";
import { useReducedMotion, useSpring } from "motion/react";
import { LIGHT_SPRING } from "@/lib/skincare/motion";

/** Posición de la luz según el puntero: −1 a la izquierda, 0 en el centro y 1 a la derecha. */
export function usePointerLight() {
  const reduceMotion = useReducedMotion();
  const light = useSpring(0, LIGHT_SPRING);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    light.set(Math.min(1, Math.max(-1, ((event.clientX - left) / width) * 2 - 1)));
  };
  const onPointerLeave = () => light.set(0);

  return { light, lightHandlers: { onPointerMove, onPointerLeave } };
}
