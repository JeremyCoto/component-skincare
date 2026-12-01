"use client";

import { motion } from "motion/react";
import { DIGIT_TRANSITION } from "@/lib/skincare/motion";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function RollingDigit({ digit }: { digit: number }) {
  return (
    <span className="relative inline-block [clip-path:inset(0)]">
      {/* Cifra invisible: da el ancho y la línea base */}
      <span className="invisible">{digit}</span>
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col"
        initial={false}
        animate={{ y: `${-digit * DIGITS.length}%` }}
        transition={DIGIT_TRANSITION}
      >
        {DIGITS.map((value) => (
          <span key={value}>{value}</span>
        ))}
      </motion.span>
    </span>
  );
}

type RollingPriceProps = { value: number; currency: string };

/** Precio en el que solo ruedan las cifras que cambian. Los lectores de pantalla oyen el precio normal. */
export function RollingPrice({ value, currency }: RollingPriceProps) {
  const text = value.toFixed(2);

  return (
    <>
      <span className="sr-only">
        {currency}
        {text}
      </span>
      <span aria-hidden className="whitespace-nowrap tabular-nums">
        {currency}
        {[...text].map((character, index) => {
          // La posición se cuenta desde la derecha para que cada cifra conserve su lugar.
          const key = text.length - index;
          return character === "." ? <span key={key}>.</span> : <RollingDigit key={key} digit={Number(character)} />;
        })}
      </span>
    </>
  );
}
