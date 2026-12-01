"use client";

import { useId } from "react";
import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { hexRgb, luminance, toCss } from "@/lib/skincare/color";
import { LIFT_DISTANCE, LIGHT_TRAVEL } from "@/lib/skincare/motion";
import type { Product } from "@/types/skincare";
import { ProductArtDefs } from "./product-art-defs";
import { ProductBackPrint } from "./product-back-print";
import { ProductPrint } from "./product-print";
import { SHAPES } from "./products";

const BRIGHT_LUMINANCE = 200;
/** El estampado cubre el frente; el resto del periodo es la parte de atrás del envase. */
const PRINT_PERIOD = 2.6;

const bodyOpacity = (isGlass: boolean | undefined, isBright: boolean) => {
  if (!isGlass) return 1;
  return isBright ? 0.28 : 0.8;
};

type ProductArtProps = {
  product: Product;
  /** Vueltas del envase: los enteros muestran el frente y las mitades, la parte de atrás. */
  spin?: MotionValue<number>;
  /** Elevación sobre la repisa, de 0 (apoyado) a 1. */
  lift?: MotionValue<number>;
  /** Posición de la luz, de −1 (izquierda) a 1 (derecha). */
  light?: MotionValue<number>;
  /** Tamaño impreso en la etiqueta; por defecto, el primero. */
  size?: string;
  className?: string;
};

export function ProductArt({ product, spin, lift, light, size = product.sizes[0], className }: ProductArtProps) {
  const id = "ps" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const shape = SHAPES[product.kind];
  const { print, box } = shape;
  const color = hexRgb(product.color);
  const isBright = luminance(color) > BRIGHT_LUMINANCE;
  const period = print.w * PRINT_PERIOD;
  const still = useMotionValue(0);
  const x = useTransform(spin ?? still, (turns) => -((((turns * period) % period) + period) % period));

  const lightX = light ?? still;
  const reflectionX = useTransform(lightX, (value) => value * box.w * LIGHT_TRAVEL);
  const kickerX = useTransform(reflectionX, (value) => -value * 0.6);
  const kickerOpacity = useTransform(lightX, (value) => 0.3 + Math.max(0, value) * 0.25);

  const elevation = lift ?? still;
  const liftY = useTransform(elevation, (value) => -value * LIFT_DISTANCE);
  const contactOpacity = useTransform(elevation, (value) => 0.35 * (1 - value * 0.7));
  const floorOpacity = useTransform(elevation, (value) => 1 - value * 0.25);

  return (
    <svg viewBox="0 0 200 300" className={className} aria-hidden overflow="visible">
      <ProductArtDefs
        id={id}
        bodyPath={shape.body}
        color={color}
        bodyAlpha={bodyOpacity(product.glass, isBright)}
        cap={product.cap}
        liquid={product.liquid ?? product.color}
        light={lightX}
      />

      {/* Sombra de contacto: difusa alrededor y una línea oscura donde se apoya */}
      <motion.ellipse
        cx="100"
        cy="287"
        rx={box.w * 0.7}
        ry="6"
        fill={`url(#${id}-floor)`}
        style={{ opacity: floorOpacity }}
      />
      <motion.ellipse cx="100" cy="286.3" rx={box.w * 0.47} ry="1.4" fill="#000" style={{ opacity: contactOpacity }} />

      <motion.g style={{ y: liftY }}>
        <path d={shape.body} fill={`url(#${id}-body)`} />
        <g clipPath={`url(#${id}-clip)`}>
          {product.glass && shape.fill !== undefined && (
            <>
              <rect
                x={box.x + 3}
                y={shape.fill}
                width={box.w - 6}
                height={286 - shape.fill - 9}
                fill={`url(#${id}-liquid)`}
                opacity="0.75"
              />
              <rect x={box.x + 3} y={shape.fill} width={box.w - 6} height="1.6" fill="#fff" opacity="0.45" />
              {shape.tube && (
                <rect x="98.6" y={box.y - 4} width="2.8" height={286 - box.y - 4} fill="#fff" opacity="0.4" />
              )}
              {/* Base gruesa de vidrio */}
              <rect x={box.x} y="274" width={box.w} height="12" fill={toCss(color, 0.5, 0.55)} />
              <path d={`M${box.x + 6} 275 H${box.x + box.w - 6}`} stroke="#fff" strokeOpacity="0.5" strokeWidth="0.8" />
            </>
          )}
          <motion.g style={{ x }}>
            <ProductPrint product={product} print={print} offset={0} size={size} />
            {/* La parte de atrás solo se dibuja donde el envase puede girar */}
            {spin && <ProductBackPrint product={product} print={print} offset={period / 2} />}
            <ProductPrint product={product} print={print} offset={period} size={size} />
          </motion.g>
          {/* El estampado se oscurece al curvarse hacia los lados */}
          <rect x={box.x} y={print.y - 2} width={box.w} height={print.h + 4} fill={`url(#${id}-wrap)`} opacity="0.5" />
          <rect x={box.x} y={box.y} width={box.w} height={box.h} fill={`url(#${id}-shade)`} />
          {/* Reflejos: uno ancho y suave, uno nítido y otro tenue a la derecha */}
          <motion.g style={{ x: reflectionX }}>
            <rect
              x={box.x + box.w * 0.07}
              y={box.y + 4}
              width={box.w * 0.11}
              height={box.h - 8}
              rx="3"
              fill="#fff"
              opacity={isBright ? 0.45 : 0.3}
              filter={`url(#${id}-soft)`}
            />
            <rect
              x={box.x + box.w * 0.11}
              y={box.y + 6}
              width={box.w * 0.028}
              height={box.h - 12}
              rx="1"
              fill="#fff"
              opacity="0.85"
            />
          </motion.g>
          <motion.g style={{ x: kickerX, opacity: kickerOpacity }}>
            <rect x={box.x + box.w * 0.86} y={box.y + 8} width={box.w * 0.025} height={box.h - 16} rx="1" fill="#fff" />
          </motion.g>
        </g>
        <path d={shape.body} fill="none" stroke={toCss(color, 0.45, 0.45)} strokeWidth="0.7" />
        {shape.cap(id)}
      </motion.g>
    </svg>
  );
}
