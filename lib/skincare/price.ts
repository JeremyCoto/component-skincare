import type { Product } from "@/types/skincare";

const LARGE_SIZE_FACTOR = 1.7;

/** Precio del tamaño: el primero es el base y los demás cuestan 1,7 veces más. */
export const sizePrice = (product: Product, size: string) =>
  product.price * (product.sizes.indexOf(size) > 0 ? LARGE_SIZE_FACTOR : 1);
