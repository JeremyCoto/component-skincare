"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { bagCount, bagSubtotal, lineKey } from "@/lib/skincare/bag";
import { BAG_PANEL_TRANSITION, FADE } from "@/lib/skincare/motion";
import type { BagLine } from "@/types/bag";
import { BagLineItem } from "./bag-line-item";
import { RollingPrice } from "./rolling-price";

type BagPanelProps = {
  lines: BagLine[];
  currency: string;
  onClose: () => void;
  onQuantityChange: (key: string, quantity: number) => void;
  onRemove: (key: string) => void;
};

/** Panel lateral de la bolsa. El resto de la página queda inerte mientras está abierto. */
export function BagPanel({ lines, currency, onClose, onQuantityChange, onRemove }: BagPanelProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const count = bagCount(lines);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, []);

  const handleRemove = (key: string) => {
    onRemove(key);
    // El botón pulsado desaparece con su línea: el foco pasa a un control que sigue ahí.
    closeRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className="fixed inset-0 z-50">
      <motion.div
        aria-hidden
        onClick={onClose}
        className="absolute inset-0 bg-[#111111]/20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={FADE}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Bag"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={BAG_PANEL_TRANSITION}
        className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-[#f3f1ed] shadow-[-24px_0_60px_-24px_rgba(0,0,0,0.22)]"
      >
        <header className="flex h-[76px] shrink-0 items-center justify-between pr-4 pl-6">
          <h2 className="text-[20px] font-semibold tracking-[-0.015em]">
            Bag <span className="font-normal text-[#6f6a64] tabular-nums">{count}</span>
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="grid size-11 place-items-center rounded-xl transition-colors duration-100 hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-[#111111] active:bg-black/[0.07]"
          >
            <X className="size-[19px]" strokeWidth={1.6} />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6">
          <ul className="divide-y divide-[#d9d4cd] border-t border-[#d9d4cd]">
            <AnimatePresence initial={false}>
              {lines.map((line) => {
                const key = lineKey(line);
                return (
                  <BagLineItem
                    key={key}
                    line={line}
                    currency={currency}
                    onQuantityChange={(quantity) => onQuantityChange(key, quantity)}
                    onRemove={() => handleRemove(key)}
                  />
                );
              })}
            </AnimatePresence>
          </ul>
          {lines.length === 0 && (
            <div className="pt-12 text-center">
              <p className="text-[19px] font-semibold tracking-[-0.015em]">Your bag is empty</p>
              <p className="mt-1.5 text-[15px] text-[#6f6a64]">Pick something from the shelf to begin.</p>
            </div>
          )}
        </div>

        <footer className="shrink-0 border-t border-[#d9d4cd] px-6 pt-5 pb-[max(24px,env(safe-area-inset-bottom))]">
          {lines.length > 0 && (
            <div className="mb-5">
              <div className="flex items-baseline justify-between text-[17px] font-semibold tracking-[-0.01em] tabular-nums">
                <span>Subtotal</span>
                <span>
                  <RollingPrice value={bagSubtotal(lines)} currency={currency} />
                </span>
              </div>
              <p className="mt-1 text-[14px] text-[#6f6a64]">Free delivery, arrives in 2 to 3 days</p>
            </div>
          )}
          <button
            type="button"
            onClick={onClose}
            className="h-12 w-full rounded-[10px] bg-[#111111] text-[16px] font-medium tracking-[-0.01em] text-white transition-[background-color,transform] duration-100 hover:bg-[#000000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-[0.98]"
          >
            {lines.length > 0 ? "Keep browsing" : "Browse the shelf"}
          </button>
        </footer>
      </motion.div>
    </div>
  );
}
