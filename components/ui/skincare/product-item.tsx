"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import { LIFT_SPRING, SPRING } from "@/lib/skincare/motion";
import type { Product } from "@/types/skincare";
import { ProductArt } from "./product-art";
import { usePointerLight } from "./use-pointer-light";

type ProductItemProps = {
  product: Product;
  /** Retraso de la entrada, en milisegundos. */
  enterDelay: number;
  currency: string;
  /** Está en su página: aquí queda su hueco. */
  isAway: boolean;
  onOpen: (id: string) => void;
  /** Registra el botón para devolverle el foco al cerrar la página. */
  registerButton: (id: string, button: HTMLButtonElement | null) => void;
};

export function ProductItem({ product, enterDelay, currency, isAway, onOpen, registerButton }: ProductItemProps) {
  const reduceMotion = useReducedMotion();
  const { light, lightHandlers } = usePointerLight();
  const lift = useSpring(0, LIFT_SPRING);

  const raise = () => {
    if (!reduceMotion) lift.set(1);
  };
  const lower = () => lift.set(0);

  const handleClick = () => {
    lift.jump(0);
    onOpen(product.id);
  };

  return (
    <div
      data-slot="product"
      className="flex flex-col items-center transition-opacity duration-300 motion-safe:animate-product-in"
      style={{ animationDelay: `${enterDelay}ms` }}
    >
      {isAway ? (
        <div className="aspect-[2/3] w-full max-w-[160px]" />
      ) : (
        <motion.button
          ref={(button) => registerButton(product.id, button)}
          layoutId={`product-${product.id}`}
          type="button"
          onClick={handleClick}
          onHoverStart={raise}
          onHoverEnd={lower}
          onFocus={(event) => event.currentTarget.matches(":focus-visible") && raise()}
          onBlur={lower}
          {...lightHandlers}
          aria-label={`${product.name}, ${currency}${product.price}`}
          transition={SPRING}
          className="relative aspect-[2/3] w-full max-w-[160px] cursor-pointer rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
        >
          <ProductArt product={product} lift={lift} light={light} className="size-full" />
        </motion.button>
      )}
    </div>
  );
}
