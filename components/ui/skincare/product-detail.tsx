"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { FADE, PANEL_OFFSET, PANEL_TRANSITION } from "@/lib/skincare/motion";
import { sizePrice } from "@/lib/skincare/price";
import type { Product } from "@/types/skincare";
import { BackButton } from "./back-button";
import { ProductAccordion } from "./product-accordion";
import { ProductRating } from "./product-rating";
import { ProductStage } from "./product-stage";
import { PurchaseControls } from "./purchase-controls";
import { RollingPrice } from "./rolling-price";
import { SizePicker } from "./size-picker";
import { usePointerLight } from "./use-pointer-light";

type ProductDetailProps = {
  product: Product;
  currency: string;
  onClose: () => void;
  /** `from` es el lugar del producto en pantalla, o `null` si está fuera de la vista. */
  onAdd: (size: string, quantity: number, from: DOMRect | null) => void;
};

export function ProductDetail({ product, currency, onClose, onAdd }: ProductDetailProps) {
  const [size, setSize] = useState(product.sizes[0]);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const { light, lightHandlers } = usePointerLight();
  const price = sizePrice(product, size);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  const handleAdd = (quantity: number) => {
    const rect = dialogRef.current?.querySelector("[data-turntable] svg")?.getBoundingClientRect();
    const isVisible = rect !== undefined && rect.bottom > 0 && rect.top < window.innerHeight;
    onAdd(size, quantity, isVisible ? rect : null);
  };

  return (
    <motion.div
      ref={dialogRef}
      {...lightHandlers}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-20 overflow-y-auto"
    >
      <motion.div
        className="fixed inset-0 bg-[#f3f1ed]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={FADE}
      />
      <div className="relative mx-auto grid min-h-full max-w-[1080px] grid-cols-1 items-center gap-8 px-5 pt-20 pb-12 md:grid-cols-[1.05fr_1fr] md:gap-14">
        <ProductStage product={product} size={size} light={light} />

        <motion.div
          initial={{ opacity: 0, x: PANEL_OFFSET }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: PANEL_OFFSET }}
          transition={PANEL_TRANSITION}
          className="relative z-20"
        >
          <BackButton buttonRef={closeRef} onClick={onClose} />
          <div className="text-[14px] text-[#6f6a64]">{product.category}</div>
          <h2 className="mt-1 text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.022em]">
            {product.name}
          </h2>
          <p className="mt-2 text-[19px] leading-snug text-[#6f6a64]">{product.tagline}</p>
          <ProductRating product={product} />

          <div className="mt-6 flex items-baseline gap-2.5 tabular-nums">
            <span className="text-[24px] font-semibold tracking-[-0.01em]">
              <RollingPrice value={price} currency={currency} />
            </span>
            {product.compareAt && (
              <span className="text-[17px] text-[#8f8982] line-through">
                <RollingPrice value={product.compareAt * (price / product.price)} currency={currency} />
              </span>
            )}
          </div>
          <p className="mt-4 max-w-[54ch] text-[17px] leading-[1.47] tracking-[-0.01em] text-[#111111]/85">
            {product.description}
          </p>

          <SizePicker product={product} currency={currency} value={size} onChange={setSize} />
          <PurchaseControls onAdd={handleAdd} />

          <dl className="mt-6 grid gap-1 text-[14px] leading-snug">
            <div className="flex gap-2">
              <dt className="font-semibold">Delivery:</dt>
              <dd className="text-[#6f6a64]">Free, arrives in 2 to 3 days</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold">Pickup:</dt>
              <dd className="text-[#6f6a64]">Ready today at most stores</dd>
            </div>
          </dl>

          <ProductAccordion product={product} />
        </motion.div>
      </div>
    </motion.div>
  );
}
