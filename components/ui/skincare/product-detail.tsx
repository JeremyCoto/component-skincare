"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useIsPresent, type Variants } from "motion/react";
import { FADE, PANEL_OFFSET, PANEL_TRANSITION, PANEL_TRAVEL, SPRING } from "@/lib/skincare/motion";
import type { Direction } from "@/types/navigation";
import type { Product } from "@/types/skincare";
import { BackButton } from "./back-button";
import { ProductInfo } from "./product-info";
import { ProductPager } from "./product-pager";
import { ProductStage } from "./product-stage";
import { usePointerLight } from "./use-pointer-light";
import { useSwipe } from "./use-swipe";

const swap: Variants = {
  enter: (direction: Direction) =>
    direction === 0 ? { x: 0, opacity: 1 } : { x: direction * PANEL_TRAVEL, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: (direction: Direction) => ({ x: -direction * PANEL_TRAVEL, opacity: 0 }),
};

type ProductDetailProps = {
  product: Product;
  index: number;
  total: number;
  direction: Direction;
  currency: string;
  onClose: () => void;
  onGo: (direction: 1 | -1) => void;
  /** `from` es el lugar del producto en pantalla, o `null` si está fuera de la vista. */
  onAdd: (size: string, quantity: number, from: DOMRect | null) => void;
};

export function ProductDetail({
  product,
  index,
  total,
  direction,
  currency,
  onClose,
  onGo,
  onAdd,
}: ProductDetailProps) {
  const isPresent = useIsPresent();
  const [choice, setChoice] = useState({ productId: product.id, size: product.sizes[0] });
  const size = choice.productId === product.id ? choice.size : product.sizes[0];
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const swipeHandlers = useSwipe(onGo);
  const { light, lightHandlers } = usePointerLight();

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    dialogRef.current?.scrollTo({ top: 0 });
  }, [product.id]);

  const handleAdd = (quantity: number) => {
    const rect = dialogRef.current
      ?.querySelector(`[data-turntable="${CSS.escape(product.id)}"] svg`)
      ?.getBoundingClientRect();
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
      className="fixed inset-0 z-20 overflow-x-hidden overflow-y-auto"
    >
      <motion.div
        className="fixed inset-0 bg-[#f3f1ed]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={FADE}
      />
      <div
        {...swipeHandlers}
        className="relative mx-auto grid min-h-full touch-pan-y max-w-[1080px] grid-cols-1 items-center gap-8 px-5 pt-20 pb-12 md:grid-cols-[1.05fr_1fr] md:gap-14"
      >
        <ProductStage product={product} size={size} light={light} direction={direction} isClosing={!isPresent} />

        <motion.div
          initial={{ opacity: 0, x: PANEL_OFFSET }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: PANEL_OFFSET }}
          transition={PANEL_TRANSITION}
          className="relative z-20"
        >
          <div className="mb-6 flex h-[30.5px] items-center justify-between">
            <BackButton buttonRef={closeRef} onClick={onClose} />
            {total > 1 && <ProductPager index={index} total={total} onGo={onGo} />}
          </div>
          <p className="sr-only" aria-live="polite">
            {product.name}
          </p>
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.div
              key={product.id}
              custom={direction}
              variants={swap}
              initial="enter"
              animate="center"
              exit="exit"
              transition={SPRING}
            >
              <ProductInfo
                product={product}
                currency={currency}
                size={size}
                onSizeChange={(next) => setChoice({ productId: product.id, size: next })}
                onAdd={handleAdd}
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}
