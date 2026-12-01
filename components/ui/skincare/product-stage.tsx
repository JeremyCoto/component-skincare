"use client";

import { motion } from "motion/react";
import { FADE, SPRING } from "@/lib/skincare/motion";
import type { Product } from "@/types/skincare";
import { ProductArt } from "./product-art";
import { pageZoom } from "./products";
import { useProductSpin } from "./use-product-spin";

/** Punto donde el envase toca la superficie. */
const STANDING_POINT = "50% 96.7%";

/** El producto que llega desde la repisa, apoyado en una superficie blanca. */
export function ProductStage({ product }: { product: Product }) {
  const { spin, dragHandlers } = useProductSpin();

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
          animate={{ scale: pageZoom(product.kind) }}
          exit={{ scale: 1 }}
          transition={SPRING}
        >
          <ProductArt product={product} spin={spin} className="size-full" />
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
      <p className="mt-6 text-[12px] text-[#8f8982]">Drag to turn</p>
    </div>
  );
}
