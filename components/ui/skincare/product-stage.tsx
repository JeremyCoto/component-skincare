"use client";

import { AnimatePresence, motion, type MotionValue, type Variants } from "motion/react";
import { FADE, SPRING, STAGE_TRAVEL } from "@/lib/skincare/motion";
import { sizeScale } from "@/lib/skincare/price";
import type { Direction } from "@/types/navigation";
import type { Product } from "@/types/skincare";
import { ProductArt } from "./product-art";
import { pageZoom } from "./products";
import { useProductSpin } from "./use-product-spin";

/** Punto donde el envase toca la superficie. */
const STANDING_POINT = "50% 96.7%";

/** Al abrir (sentido 0), el recorrido lo hace el layout compartido. */
const slide: Variants = {
  enter: (direction: Direction) =>
    direction === 0 ? { x: 0, opacity: 1 } : { x: direction * STAGE_TRAVEL, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: (direction: Direction) => ({ x: -direction * STAGE_TRAVEL, opacity: 0 }),
};

/** Entre productos, el layout se coloca al instante: el que entra no vuela desde la repisa. */
const INSTANT_LAYOUT = { ...SPRING, layout: { type: false } } as const;

type ProductStageProps = {
  product: Product;
  size: string;
  light: MotionValue<number>;
  /** Último sentido de paso, que marca hacia dónde gira el envase. */
  direction: Direction;
  /** La página se está cerrando: el producto vuelve a la repisa. */
  isClosing: boolean;
};

/** El producto que llega desde la repisa, apoyado en una superficie blanca. */
export function ProductStage({ product, size: chosenSize, light, direction, isClosing }: ProductStageProps) {
  const { spin, isBack, flip, dragHandlers } = useProductSpin(product.id, direction, isClosing);
  // Al cerrar, la etiqueta recupera el tamaño que tiene en la repisa.
  const size = isClosing ? product.sizes[0] : chosenSize;
  const scale = pageZoom(product.kind) * sizeScale(product, size);

  return (
    <div className="relative flex flex-col items-center justify-center md:h-[calc(100dvh-7rem)]">
      <div className="relative z-10 grid *:col-start-1 *:row-start-1">
        <AnimatePresence custom={direction}>
          <motion.div
            key={product.id}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={SPRING}
          >
            <motion.div
              data-turntable={product.id}
              layoutId={`product-${product.id}`}
              transition={direction === 0 ? SPRING : INSTANT_LAYOUT}
              className="relative aspect-[2/3] h-[44vh] cursor-grab touch-none select-none active:cursor-grabbing md:h-[62vh]"
              {...dragHandlers}
            >
              {/* Los envases pequeños crecen desde su base hasta llenar el espacio */}
              <motion.div
                className="pointer-events-none size-full"
                style={{ transformOrigin: STANDING_POINT }}
                initial={{ scale: direction === 0 ? 1 : scale }}
                animate={{ scale: isClosing ? 1 : scale }}
                transition={SPRING}
              >
                <ProductArt product={product} spin={spin} size={size} light={light} className="size-full" />
              </motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
      <motion.div
        aria-hidden
        className="relative -mt-[1.5%] h-[18px] w-[86%] rounded-[3px] bg-[linear-gradient(to_bottom,#ffffff,#ececf0)] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.18)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={FADE}
      />
      <p className="mt-4 flex items-center gap-1 text-[12px] text-[#6f6a64]">
        Drag to turn
        <span aria-hidden>·</span>
        <button
          type="button"
          onClick={flip}
          className="rounded-md px-1 py-2 text-[#111111] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#111111]"
        >
          {isBack ? "See the front" : "See the back"}
        </button>
      </p>
    </div>
  );
}
