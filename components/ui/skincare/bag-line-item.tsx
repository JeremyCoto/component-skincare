"use client";

import { motion } from "motion/react";
import { MAX_LINE_QUANTITY } from "@/lib/skincare/bag";
import { SPRING } from "@/lib/skincare/motion";
import { sizePrice } from "@/lib/skincare/price";
import type { BagLine } from "@/types/bag";
import { ProductArt } from "./product-art";
import { pageZoom } from "./products";
import { QuantityStepper } from "./quantity-stepper";
import { RollingPrice } from "./rolling-price";

type BagLineItemProps = {
  line: BagLine;
  currency: string;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

/** Producto en la bolsa, apoyado en su propia repisa. */
export function BagLineItem({ line, currency, onQuantityChange, onRemove }: BagLineItemProps) {
  const { product, size, quantity } = line;

  return (
    <motion.li
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={SPRING}
      className="overflow-hidden"
    >
      <div className="flex gap-5 py-5">
        <div aria-hidden className="w-[92px] shrink-0 pt-1">
          <div
            className="mx-auto h-[96px] w-[64px] origin-[50%_95.3%]"
            style={{ transform: `scale(${pageZoom(product.kind)})` }}
          >
            <ProductArt product={product} size={size} className="size-full" />
          </div>
          <div className="relative -mt-[5px] h-[6px] rounded-[1px] bg-[linear-gradient(to_bottom,#ffffff,#e6e6ea)] shadow-[0_8px_14px_-6px_rgba(0,0,0,0.2)]" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[15px] leading-snug font-medium">{product.name}</h3>
            <span className="text-[15px] tabular-nums">
              <RollingPrice value={sizePrice(product, size) * quantity} currency={currency} />
            </span>
          </div>
          <p className="mt-0.5 text-[13px] text-[#6f6a64]">{size}</p>
          <div className="mt-auto flex items-center justify-between pt-3">
            <QuantityStepper
              compact
              value={quantity}
              max={MAX_LINE_QUANTITY}
              onChange={onQuantityChange}
              itemName={`${product.name}, ${size}`}
            />
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove ${product.name}, ${size}`}
              className="rounded-md px-1.5 py-2 text-[13px] text-[#6f6a64] underline-offset-4 transition-colors hover:text-[#111111] hover:underline focus-visible:outline-2 focus-visible:outline-[#111111]"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </motion.li>
  );
}
