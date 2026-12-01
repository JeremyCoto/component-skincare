/**
 * Product Shelf. Designed & built by Aakash Mehra (https://aakashmehra.com). MIT License.
 *
 * Una pared con tres repisas y doce cosméticos dibujados en SVG. Al pulsar uno, se desplaza hasta su
 * página de producto y da una vuelta mientras el estampado recorre el envase. Se puede arrastrar para
 * girarlo. "Shelf" o Escape lo devuelven a su lugar en la repisa.
 */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup } from "motion/react";
import { BRAND } from "@/lib/skincare/brand";
import { addLine, bagCount, removeLine, setLineQuantity } from "@/lib/skincare/bag";
import { BAG_BUMP_KEYFRAMES, BAG_BUMP_OPTIONS } from "@/lib/skincare/motion";
import { DEFAULT_PRODUCTS } from "@/lib/skincare/products";
import { cn } from "@/lib/utils";
import type { BagLine } from "@/types/bag";
import type { ProductShelfProps } from "@/types/skincare";
import { BagButton } from "./skincare/bag-button";
import { BagPanel } from "./skincare/bag-panel";
import { ProductDetail } from "./skincare/product-detail";
import { ShelfRow } from "./skincare/shelf-row";

export { DEFAULT_PRODUCTS };
export type { Product, ProductShelfProps } from "@/types/skincare";

const PRODUCTS_PER_ROW = 4;
const ROW_LABELS = ["Skincare", "Treatments and fragrance", "Body and lips"];

export function ProductShelf({ products = DEFAULT_PRODUCTS, currency = "$", className, children }: ProductShelfProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [bag, setBag] = useState<BagLine[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const bagRef = useRef<HTMLButtonElement | null>(null);
  const buttonsRef = useRef(new Map<string, HTMLButtonElement>());
  const lastOpenIdRef = useRef<string | null>(null);
  const openProduct = products.find((product) => product.id === openId) ?? null;

  const close = useCallback(() => setOpenId(null), []);

  const registerButton = useCallback((id: string, button: HTMLButtonElement | null) => {
    if (button) buttonsRef.current.set(id, button);
    else buttonsRef.current.delete(id);
  }, []);

  useEffect(() => {
    if (!openId) {
      // Al cerrar, el foco vuelve al producto de origen, que acaba de montarse otra vez en la repisa.
      if (lastOpenIdRef.current) buttonsRef.current.get(lastOpenIdRef.current)?.focus({ preventScroll: true });
      lastOpenIdRef.current = null;
      return;
    }
    lastOpenIdRef.current = openId;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isBagOpen) close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openId, isBagOpen, close]);

  const closeBag = useCallback(() => setIsBagOpen(false), []);

  useEffect(() => {
    if (!isBagOpen) return;
    const bagButton = bagRef.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBag();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      bagButton?.focus({ preventScroll: true });
    };
  }, [isBagOpen, closeBag]);

  const addToBag = (size: string, quantity: number) => {
    if (!openProduct) return;
    setBag((lines) => addLine(lines, { product: openProduct, size, quantity }));
    bagRef.current?.animate(BAG_BUMP_KEYFRAMES, BAG_BUMP_OPTIONS);
  };

  return (
    <div
      className={cn(
        "relative min-h-dvh w-full overflow-x-hidden bg-[#f3f1ed] font-sans text-[#111] antialiased",
        className,
      )}
    >
      {/* Todo menos la bolsa queda inerte mientras está abierta */}
      <div inert={isBagOpen} className="contents">
        {/* La marca y la bolsa también flotan sobre la página de producto */}
        <div className="pointer-events-none fixed top-4 left-5 z-30 flex h-11 items-center text-[15px] font-semibold tracking-[0.18em]">
          {BRAND}
        </div>
        <BagButton
          buttonRef={bagRef}
          count={bagCount(bag)}
          shownCount={bagCount(bag)}
          isOpen={isBagOpen}
          onOpen={() => setIsBagOpen(true)}
        />

        <LayoutGroup>
          <main inert={openProduct !== null} className="mx-auto w-full max-w-[1080px] px-5 pt-16 pb-12">
            {ROW_LABELS.map((label, row) => (
              <ShelfRow
                key={label}
                label={label}
                products={products.slice(row * PRODUCTS_PER_ROW, (row + 1) * PRODUCTS_PER_ROW)}
                currency={currency}
                openId={openId}
                onOpen={setOpenId}
                registerButton={registerButton}
              />
            ))}
          </main>

          <AnimatePresence>
            {openProduct && (
              <ProductDetail
                key={openProduct.id}
                product={openProduct}
                currency={currency}
                onClose={close}
                onAdd={addToBag}
              />
            )}
          </AnimatePresence>
        </LayoutGroup>
        {children}
      </div>

      <AnimatePresence>
        {isBagOpen && (
          <BagPanel
            lines={bag}
            currency={currency}
            onClose={closeBag}
            onQuantityChange={(key, quantity) => setBag((lines) => setLineQuantity(lines, key, () => quantity))}
            onRemove={(key) => setBag((lines) => removeLine(lines, key))}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
