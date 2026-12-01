"use client";

import { motion } from "motion/react";
import { SPRING } from "@/lib/skincare/motion";
import type { Product } from "@/types/skincare";
import { ProductArt } from "./product-art";

type ProductItemProps = {
  product: Product;
  currency: string;
  isOpen: boolean;
  onOpen: (id: string) => void;
  /** Registra el botón para devolverle el foco al cerrar la página. */
  registerButton: (id: string, button: HTMLButtonElement | null) => void;
};

export function ProductItem({ product, currency, isOpen, onOpen, registerButton }: ProductItemProps) {
  return (
    <div className="flex flex-col items-center">
      {isOpen ? (
        <div className="aspect-[2/3] w-full max-w-[160px]" />
      ) : (
        <motion.button
          ref={(button) => registerButton(product.id, button)}
          layoutId={`product-${product.id}`}
          type="button"
          onClick={() => onOpen(product.id)}
          aria-label={`${product.name}, ${currency}${product.price}`}
          transition={SPRING}
          className="relative aspect-[2/3] w-full max-w-[160px] cursor-pointer rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
        >
          <ProductArt product={product} className="size-full" />
        </motion.button>
      )}
    </div>
  );
}
