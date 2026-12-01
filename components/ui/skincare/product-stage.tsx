"use client";

import { motion, type MotionValue } from "motion/react";
import { FADE, SPRING } from "@/lib/skincare/motion";
import { sizeScale } from "@/lib/skincare/price";
import type { Product } from "@/types/skincare";
import { ProductArt } from "./product-art";
import { pageZoom } from "./products";
import { useProductSpin } from "./use-product-spin";

/** Punto donde el envase toca la superficie. */
const STANDING_POINT = "50% 96.7%";

type ProductStageProps = { product: Product; size: string; light: MotionValue<number> };

/** El producto que llega desde la repisa, apoyado en una superficie blanca. */
export function ProductStage({ product, size, light }: ProductStageProps) {
  const { spin, isBack, flip, dragHandlers } = useProductSpin();

  return (
    <div className="relative flex flex-col items-center justify-center md:h-[calc(100dvh-7rem)]">
      <motion.div
        data-turntable
        layoutId={`product-${product.id}`}
        transition={SPRING}
        className="relative z-10 aspect-[2/3] h-[44vh] cursor-grab touch-none select-none active:cursor-grabbing md:h-[62vh]"
        {...dragHandlers}
      >
        {/* Los envases pequeños crecen desde su base hasta llenar el espacio */}
        <motion.div
          className="pointer-events-none size-full"
          style={{ transformOrigin: STANDING_POINT }}
          initial={{ scale: 1 }}
          animate={{ scale: pageZoom(product.kind) * sizeScale(product, size) }}
          exit={{ scale: 1 }}
          transition={SPRING}
        >
          <ProductArt product={product} spin={spin} size={size} light={light} className="size-full" />
        </motion.div>
      </motion.div>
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
