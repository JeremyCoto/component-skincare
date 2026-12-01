"use client";

import type { RefObject } from "react";
import { ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { SPRING } from "@/lib/skincare/motion";

type BagButtonProps = {
  buttonRef: RefObject<HTMLButtonElement | null>;
  /** Unidades reales en la bolsa, para la etiqueta accesible. */
  count: number;
  /** Unidades que muestra el contador: las que ya han llegado. */
  shownCount: number;
  isOpen: boolean;
  onOpen: () => void;
};

export function BagButton({ buttonRef, count, shownCount, isOpen, onOpen }: BagButtonProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`}
      className="fixed top-4 right-4 z-30 grid size-11 place-items-center rounded-xl bg-white/80 text-[#111111] shadow-[0_2px_12px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.06] backdrop-blur-xl transition-[transform,background-color] duration-100 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#111111] active:scale-[0.94]"
    >
      <ShoppingBag className="size-[19px]" strokeWidth={1.6} />
      {shownCount > 0 && (
        <motion.span
          key={shownCount}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={SPRING}
          className="absolute -top-1.5 -right-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-[9px] bg-[#111111] px-1 text-[11px] font-semibold text-white tabular-nums"
        >
          {shownCount}
        </motion.span>
      )}
    </button>
  );
}
