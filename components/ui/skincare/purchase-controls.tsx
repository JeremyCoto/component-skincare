"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { ADDED_LABEL_MS } from "@/lib/skincare/motion";

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 9;

/** Cantidad y botón para añadir a la bolsa. */
export function PurchaseControls({ onAdd }: { onAdd: (quantity: number) => void }) {
  const [quantity, setQuantity] = useState(MIN_QUANTITY);
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    onAdd(quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), ADDED_LABEL_MS);
  };

  return (
    <div className="mt-7 flex items-stretch gap-3">
      <div className="flex items-center rounded-xl border border-[#d9d4cd] bg-white">
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => setQuantity((current) => Math.max(MIN_QUANTITY, current - 1))}
          className="grid h-full w-11 place-items-center rounded-l-xl text-[#111111] transition-colors active:bg-black/[0.06] disabled:text-[#d9d4cd]"
          disabled={quantity === MIN_QUANTITY}
        >
          <Minus className="size-4" />
        </button>
        <span className="w-7 text-center text-[17px] tabular-nums" aria-live="polite">
          {quantity}
        </span>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setQuantity((current) => Math.min(MAX_QUANTITY, current + 1))}
          className="grid h-full w-11 place-items-center rounded-r-xl text-[#111111] transition-colors active:bg-black/[0.06]"
        >
          <Plus className="size-4" />
        </button>
      </div>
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
