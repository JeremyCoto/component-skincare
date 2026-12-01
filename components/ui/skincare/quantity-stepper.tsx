import { Minus, Plus } from "lucide-react";
import { MIN_QUANTITY } from "@/lib/skincare/bag";
import { cn } from "@/lib/utils";

type QuantityStepperProps = {
  value: number;
  max: number;
  onChange: (quantity: number) => void;
  /** Versión pequeña para la bolsa. */
  compact?: boolean;
  /** Nombre del producto, cuando hay varios controles en pantalla. */
  itemName?: string;
};

export function QuantityStepper({ value, max, onChange, compact = false, itemName }: QuantityStepperProps) {
  const suffix = itemName ? ` of ${itemName}` : "";
  const buttonClass = cn(
    "grid place-items-center text-[#111111] transition-colors active:bg-black/[0.06] disabled:text-[#d9d4cd]",
    compact ? "size-9 focus-visible:outline-2 focus-visible:outline-[#111111]" : "h-full w-11",
  );
  const iconClass = compact ? "size-3.5" : "size-4";

  return (
    <div
      className={cn("flex items-center border border-[#d9d4cd] bg-white", compact ? "rounded-[10px]" : "rounded-xl")}
    >
      <button
        type="button"
        aria-label={`Decrease quantity${suffix}`}
        onClick={() => onChange(Math.max(MIN_QUANTITY, value - 1))}
        className={cn(buttonClass, compact ? "rounded-l-[9px]" : "rounded-l-xl")}
        disabled={value === MIN_QUANTITY}
      >
        <Minus className={iconClass} />
      </button>
      <span className={cn("w-7 text-center tabular-nums", compact ? "text-[14px]" : "text-[17px]")} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label={`Increase quantity${suffix}`}
        onClick={() => onChange(Math.min(max, value + 1))}
        className={cn(buttonClass, compact ? "rounded-r-[9px]" : "rounded-r-xl")}
      >
        <Plus className={iconClass} />
      </button>
    </div>
  );
}
