import type { BagLine } from "@/types/bag";
import { sizePrice } from "./price";

export const MIN_QUANTITY = 1;
/** Máximo por compra en la página y por línea en la bolsa. */
export const MAX_QUANTITY = 9;
export const MAX_LINE_QUANTITY = 99;

export const lineKey = ({ product, size }: Pick<BagLine, "product" | "size">) => `${product.id}:${size}`;

export const addLine = (lines: BagLine[], added: BagLine): BagLine[] => {
  const key = lineKey(added);
  if (!lines.some((line) => lineKey(line) === key)) return [...lines, added];
  return setLineQuantity(lines, key, (quantity) => quantity + added.quantity);
};

export const setLineQuantity = (lines: BagLine[], key: string, update: (quantity: number) => number): BagLine[] =>
  lines.map((line) =>
    lineKey(line) === key
      ? { ...line, quantity: Math.min(MAX_LINE_QUANTITY, Math.max(MIN_QUANTITY, update(line.quantity))) }
      : line,
  );

export const removeLine = (lines: BagLine[], key: string): BagLine[] => lines.filter((line) => lineKey(line) !== key);

export const bagCount = (lines: BagLine[]) => lines.reduce((total, line) => total + line.quantity, 0);

export const bagSubtotal = (lines: BagLine[]) =>
  lines.reduce((total, { product, size, quantity }) => total + sizePrice(product, size) * quantity, 0);
