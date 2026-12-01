"use client";

import { useCallback, useState } from "react";
import type { Direction } from "@/types/navigation";
import type { Product } from "@/types/skincare";

type Navigation = {
  openId: string | null;
  direction: Direction;
  /** Productos vistos desde que se abrió la página: su hueco en la repisa queda vacío hasta volver. */
  awayIds: string[];
};

const ON_SHELF: Navigation = { openId: null, direction: 0, awayIds: [] };

/** Producto abierto y paso al anterior o al siguiente, en bucle. */
export function useProductNavigation(products: Product[]) {
  const [navigation, setNavigation] = useState<Navigation>(ON_SHELF);
  const { openId } = navigation;
  const index = products.findIndex((product) => product.id === openId);

  const open = useCallback((id: string) => setNavigation({ openId: id, direction: 0, awayIds: [id] }), []);
  const close = useCallback(() => setNavigation(ON_SHELF), []);

  const go = useCallback(
    (direction: 1 | -1) => {
      if (index < 0 || products.length < 2) return;
      const nextId = products[(index + direction + products.length) % products.length].id;
      setNavigation(({ awayIds }) => ({
        openId: nextId,
        direction,
        awayIds: awayIds.includes(nextId) ? awayIds : [...awayIds, nextId],
      }));
    },
    [index, products],
  );

  return { ...navigation, index, open, close, go };
}
