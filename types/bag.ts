import type { Product } from "./skincare";

/** Línea de la bolsa: un producto en un tamaño concreto. */
export type BagLine = { product: Product; size: string; quantity: number };
