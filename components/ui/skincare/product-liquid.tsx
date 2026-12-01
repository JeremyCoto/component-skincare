"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";
import type { MotionValue } from "motion/react";
import { LIQUID_MAX_TILT, LIQUID_SPRING, LIQUID_TILT_PER_TURN } from "@/lib/skincare/motion";
import type { Box } from "@/types/skincare";

/** Grosor de la línea clara de la superficie. */
const SURFACE = 1.6;
const BOTTOM = 277;

type ProductLiquidProps = { id: string; box: Box; level: number; spin?: MotionValue<number> };

/** Líquido que se inclina con la velocidad del giro y vuelve a su nivel. */
export function ProductLiquid({ id, box, level, spin }: ProductLiquidProps) {
  const reduceMotion = useReducedMotion();
  const still = useMotionValue(0);
  const velocity = useVelocity(spin ?? still);
  const target = useTransform(velocity, (turnsPerSecond) => {
    if (reduceMotion) return 0;
    return Math.min(LIQUID_MAX_TILT, Math.max(-LIQUID_MAX_TILT, turnsPerSecond * LIQUID_TILT_PER_TURN));
  });
  const tilt = useSpring(target, LIQUID_SPRING);

  const left = box.x + 3;
  const right = box.x + box.w - 3;
  const body = useTransform(tilt, (t) => `M${left} ${level + t} L${right} ${level - t} V${BOTTOM} H${left} Z`);
  const surface = useTransform(
    tilt,
    (t) => `M${left} ${level + t} L${right} ${level - t} v${SURFACE} L${left} ${level + t + SURFACE} Z`,
  );

  return (
    <>
      <motion.path d={body} fill={`url(#${id}-liquid)`} opacity="0.75" />
      <motion.path d={surface} fill="#fff" opacity="0.45" />
    </>
  );
}
