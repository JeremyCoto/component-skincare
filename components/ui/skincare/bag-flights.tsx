"use client";

import { motion } from "motion/react";
import { FLIGHT_DURATION, FLIGHT_EASE_X, FLIGHT_EASE_Y, FLIGHT_END_HEIGHT } from "@/lib/skincare/motion";
import type { BagFlight } from "@/types/bag";
import { ProductArt } from "./product-art";

type BagFlightsProps = { flights: BagFlight[]; onLand: (id: number) => void };

const centerOf = (start: number, length: number) => start + length / 2;

/** Copias del producto que viajan hasta la bolsa; son decorativas. */
export function BagFlights({ flights, onLand }: BagFlightsProps) {
  return flights.map(({ id, product, size, from, to }) => (
    <motion.div
      key={id}
      aria-hidden
      className="pointer-events-none fixed z-40"
      style={{ left: from.x, top: from.y, width: from.width, height: from.height }}
      initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
      animate={{
        x: centerOf(to.x, to.width) - centerOf(from.x, from.width),
        y: centerOf(to.y, to.height) - centerOf(from.y, from.height),
        scale: FLIGHT_END_HEIGHT / from.height,
        opacity: [1, 1, 0],
      }}
      transition={{
        duration: FLIGHT_DURATION,
        x: { duration: FLIGHT_DURATION, ease: FLIGHT_EASE_X },
        y: { duration: FLIGHT_DURATION, ease: FLIGHT_EASE_Y },
        scale: { duration: FLIGHT_DURATION, ease: FLIGHT_EASE_Y },
        opacity: { duration: FLIGHT_DURATION, times: [0, 0.85, 1] },
      }}
      onAnimationComplete={() => onLand(id)}
    >
      <ProductArt product={product} size={size} className="size-full" />
    </motion.div>
  ));
}
