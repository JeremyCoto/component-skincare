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
import { DEFAULT_PRODUCTS } from "@/lib/skincare/products";
import { cn } from "@/lib/utils";
import type { ProductShelfProps } from "@/types/skincare";
import { BagButton } from "./skincare/bag-button";
import { BagFlights } from "./skincare/bag-flights";
import { BagPanel } from "./skincare/bag-panel";
import { ProductDetail } from "./skincare/product-detail";
import { ShelfRow } from "./skincare/shelf-row";
import { useBag } from "./skincare/use-bag";
import { useProductNavigation } from "./skincare/use-product-navigation";

export { DEFAULT_PRODUCTS };
export type { Product, ProductShelfProps } from "@/types/skincare";

const PRODUCTS_PER_ROW = 4;
const ROW_LABELS = ["Skincare", "Treatments and fragrance", "Body and lips"];

export function ProductShelf({ products = DEFAULT_PRODUCTS, currency = "$", className, children }: ProductShelfProps) {
  const { openId, direction, awayIds, index, open, close, go } = useProductNavigation(products);
  const bagButtonRef = useRef<HTMLButtonElement | null>(null);
  const bag = useBag(bagButtonRef);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const buttonsRef = useRef(new Map<string, HTMLButtonElement>());
  const lastOpenIdRef = useRef<string | null>(null);
  const openProduct = index >= 0 ? products[index] : null;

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
      if (isBagOpen) return;
      if (event.key === "Escape") close();
      // Las flechas pertenecen al selector de tamaño cuando tiene el foco.
      if (event.target instanceof HTMLInputElement || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openId, isBagOpen, close, go]);

  const closeBag = useCallback(() => setIsBagOpen(false), []);

  useEffect(() => {
    if (!isBagOpen) return;
    const bagButton = bagButtonRef.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBag();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      bagButton?.focus({ preventScroll: true });
    };
  }, [isBagOpen, closeBag]);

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
          buttonRef={bagButtonRef}
          count={bag.count}
          shownCount={bag.shownCount}
          isOpen={isBagOpen}
          onOpen={() => setIsBagOpen(true)}
        />

        <LayoutGroup>
          <main
            inert={openProduct !== null}
            className="mx-auto w-full max-w-[1080px] px-5 pt-16 pb-12 pointer-fine:[&:has([data-slot=product]_button:hover)_[data-slot=product]:not(:has(button:hover))]:opacity-65"
          >
            {ROW_LABELS.map((label, row) => (
              <ShelfRow
                key={label}
                row={row}
                label={label}
                products={products.slice(row * PRODUCTS_PER_ROW, (row + 1) * PRODUCTS_PER_ROW)}
                currency={currency}
                awayIds={awayIds}
                onOpen={open}
                registerButton={registerButton}
              />
            ))}
          </main>

          <AnimatePresence>
            {openProduct && (
              <ProductDetail
                key="product-page"
                product={openProduct}
                index={index}
                total={products.length}
                direction={direction}
                currency={currency}
                onClose={close}
                onGo={go}
                onAdd={(size, quantity, from) => bag.add({ product: openProduct, size, quantity }, from)}
              />
            )}
          </AnimatePresence>
        </LayoutGroup>
        {children}
      </div>

      <BagFlights flights={bag.flights} onLand={bag.land} />

      <AnimatePresence>
        {isBagOpen && (
          <BagPanel
            lines={bag.lines}
            currency={currency}
            onClose={closeBag}
            onQuantityChange={bag.setQuantity}
            onRemove={bag.remove}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
