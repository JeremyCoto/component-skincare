"use client";

import { useCallback, useRef, useState, type RefObject } from "react";
import { useReducedMotion } from "motion/react";
import { addLine, bagCount, removeLine, setLineQuantity } from "@/lib/skincare/bag";
import { BAG_BUMP_KEYFRAMES, BAG_BUMP_OPTIONS } from "@/lib/skincare/motion";
import type { BagFlight, BagLine, Rect } from "@/types/bag";

const toRect = ({ x, y, width, height }: DOMRect): Rect => ({ x, y, width, height });

/** Contenido de la bolsa y miniaturas en camino. El contador sube cuando cada una llega. */
export function useBag(buttonRef: RefObject<HTMLButtonElement | null>) {
  const reduceMotion = useReducedMotion();
  const nextFlightId = useRef(0);
  const [lines, setLines] = useState<BagLine[]>([]);
  const [flights, setFlights] = useState<BagFlight[]>([]);

  const count = bagCount(lines);
  const inFlight = flights.reduce((total, flight) => total + flight.quantity, 0);

  const bump = useCallback(() => buttonRef.current?.animate(BAG_BUMP_KEYFRAMES, BAG_BUMP_OPTIONS), [buttonRef]);

  /** `from` es el lugar del producto en pantalla, o `null` si no está a la vista. */
  const add = (line: BagLine, from: DOMRect | null) => {
    setLines((current) => addLine(current, line));
    const button = buttonRef.current;
    if (reduceMotion || !from || !button) {
      bump();
      return;
    }
    const flight: BagFlight = {
      id: nextFlightId.current++,
      product: line.product,
      size: line.size,
      quantity: line.quantity,
      from: toRect(from),
      to: toRect(button.getBoundingClientRect()),
    };
    setFlights((current) => [...current, flight]);
  };

  const land = useCallback(
    (id: number) => {
      setFlights((current) => current.filter((flight) => flight.id !== id));
      bump();
    },
    [bump],
  );

  const setQuantity = (key: string, quantity: number) =>
    setLines((current) => setLineQuantity(current, key, () => quantity));
  const remove = (key: string) => setLines((current) => removeLine(current, key));

  return {
    buttonRef,
    lines,
    flights,
    count,
    shownCount: Math.max(0, count - inFlight),
    add,
    land,
    setQuantity,
    remove,
  };
}
