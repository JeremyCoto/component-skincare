"use client";

import { useEffect, useRef, useState } from "react";
import { MAX_QUANTITY, MIN_QUANTITY } from "@/lib/skincare/bag";
import { ADDED_LABEL_MS } from "@/lib/skincare/motion";
import { QuantityStepper } from "./quantity-stepper";

/** Cantidad y botón para añadir a la bolsa. */
export function PurchaseControls({ onAdd }: { onAdd: (quantity: number) => void }) {
  const [quantity, setQuantity] = useState(MIN_QUANTITY);
  const [isAdded, setIsAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleAdd = () => {
    onAdd(quantity);
    setIsAdded(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setIsAdded(false), ADDED_LABEL_MS);
  };

  return (
    <div className="mt-7 flex items-stretch gap-3">
      <QuantityStepper value={quantity} max={MAX_QUANTITY} onChange={setQuantity} />
      <button
        type="button"
        onClick={handleAdd}
        className="h-12 flex-1 rounded-[10px] bg-[#111111] text-[16px] font-medium tracking-[-0.01em] text-white transition-[background-color,transform] duration-100 hover:bg-[#000000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-[0.98]"
      >
        <span aria-live="polite">{isAdded ? "Added to Bag" : "Add to Bag"}</span>
      </button>
    </div>
  );
}
