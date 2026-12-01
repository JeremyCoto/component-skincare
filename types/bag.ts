import type { Product } from "./skincare";

/** Línea de la bolsa: un producto en un tamaño concreto. */
export type BagLine = { product: Product; size: string; quantity: number };

export type Rect = { x: number; y: number; width: number; height: number };

/** Miniatura que viaja desde el producto hasta la bolsa. */
export type BagFlight = { id: number; product: Product; size: string; quantity: number; from: Rect; to: Rect };
