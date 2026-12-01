"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { hexRgb, mixRgb, toCss, WHITE, type RGB } from "@/lib/skincare/color";
import { LIGHT_CAP_SHIFT } from "@/lib/skincare/motion";

type ProductArtDefsProps = {
  id: string;
  bodyPath: string;
  color: RGB;
  bodyAlpha: number;
  cap: string;
  liquid: string;
  light: MotionValue<number>;
};

/** Degradados, filtro y recorte de un envase; `id` evita choques entre productos. */
export function ProductArtDefs({ id, bodyPath, color, bodyAlpha, cap, liquid, light }: ProductArtDefsProps) {
  const capColor = hexRgb(cap);
  const liquidColor = hexRgb(liquid);
  const capStart = useTransform(light, (value) => value * LIGHT_CAP_SHIFT);
  const capEnd = useTransform(light, (value) => 1 + value * LIGHT_CAP_SHIFT);

  return (
    <defs>
      {/* Cilindro iluminado desde el frente izquierdo, con rebote a la derecha */}
      <linearGradient id={`${id}-body`} x1="0" x2="1">
        <stop offset="0" stopColor={toCss(color, 0.42, bodyAlpha)} />
        <stop offset="0.06" stopColor={toCss(color, 0.64, bodyAlpha)} />
        <stop offset="0.1" stopColor={toCss(color, 0.92, bodyAlpha)} />
        <stop offset="0.16" stopColor={toCss(mixRgb(color, WHITE, 0.16), 1, bodyAlpha)} />
        <stop offset="0.36" stopColor={toCss(color, 1.02, bodyAlpha)} />
        <stop offset="0.55" stopColor={toCss(color, 0.93, bodyAlpha)} />
        <stop offset="0.76" stopColor={toCss(color, 0.78, bodyAlpha)} />
        <stop offset="0.9" stopColor={toCss(color, 0.6, bodyAlpha)} />
        <stop offset="0.95" stopColor={toCss(mixRgb(color, WHITE, 0.14), 0.9, bodyAlpha)} />
        <stop offset="1" stopColor={toCss(color, 0.5, bodyAlpha)} />
      </linearGradient>
      <motion.linearGradient id={`${id}-cap`} x1={capStart} x2={capEnd}>
        <stop offset="0" stopColor={toCss(capColor, 0.4)} />
        <stop offset="0.1" stopColor={toCss(capColor, 0.7)} />
        <stop offset="0.22" stopColor={toCss(mixRgb(capColor, WHITE, 0.6))} />
        <stop offset="0.3" stopColor={toCss(capColor, 1.02)} />
        <stop offset="0.6" stopColor={toCss(capColor, 0.86)} />
        <stop offset="0.85" stopColor={toCss(capColor, 0.62)} />
        <stop offset="0.93" stopColor={toCss(mixRgb(capColor, WHITE, 0.2), 0.9)} />
        <stop offset="1" stopColor={toCss(capColor, 0.4)} />
      </motion.linearGradient>
      <linearGradient id={`${id}-capv`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
        <stop offset="0.2" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.16" />
      </linearGradient>
      <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
        <stop offset="0.18" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.86" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.2" />
      </linearGradient>
      <linearGradient id={`${id}-wrap`} x1="0" x2="1">
        <stop offset="0" stopColor={toCss(color, 0.42)} stopOpacity="1" />
        <stop offset="0.14" stopColor={toCss(color, 0.42)} stopOpacity="0" />
        <stop offset="0.86" stopColor={toCss(color, 0.42)} stopOpacity="0" />
        <stop offset="1" stopColor={toCss(color, 0.42)} stopOpacity="1" />
      </linearGradient>
      <linearGradient id={`${id}-liquid`} x1="0" x2="1">
        <stop offset="0" stopColor={toCss(liquidColor, 0.7)} />
        <stop offset="0.3" stopColor={toCss(liquidColor, 1)} />
        <stop offset="0.7" stopColor={toCss(liquidColor, 0.92)} />
        <stop offset="1" stopColor={toCss(liquidColor, 0.7)} />
      </linearGradient>
      <filter id={`${id}-soft`} x="-50%" y="-10%" width="200%" height="120%">
        <feGaussianBlur stdDeviation="2.2" />
      </filter>
      <clipPath id={`${id}-clip`}>
        <path d={bodyPath} />
      </clipPath>
      <radialGradient id={`${id}-bulb`} cx="0.35" cy="0.25" r="0.9">
        <stop offset="0" stopColor={toCss(mixRgb(capColor, WHITE, 0.4))} />
        <stop offset="0.55" stopColor={toCss(capColor, 0.9)} />
        <stop offset="1" stopColor={toCss(capColor, 0.55)} />
      </radialGradient>
      <radialGradient id={`${id}-floor`}>
        <stop offset="0" stopColor="#000" stopOpacity="0.28" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}
