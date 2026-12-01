import { cn } from "@/lib/utils";
import { sizePrice } from "@/lib/skincare/price";
import type { Product } from "@/types/skincare";

type SizePickerProps = {
  product: Product;
  currency: string;
  value: string;
  onChange: (size: string) => void;
};

export function SizePicker({ product, currency, value, onChange }: SizePickerProps) {
  return (
    <fieldset className="mt-7">
      <legend className="mb-2.5 text-[17px] font-semibold tracking-[-0.01em]">Size</legend>
      <div className="grid grid-cols-2 gap-2.5">
        {product.sizes.map((size) => {
          const isSelected = value === size;
          return (
            <label
              key={size}
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-xl border bg-white px-4 py-3.5 text-[15px] transition-[border-color,box-shadow] duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#111111]",
                isSelected ? "border-[#111111] shadow-[0_0_0_1px_#111111]" : "border-[#d9d4cd] hover:border-[#8f8982]",
              )}
            >
              <input
                type="radio"
                name="size"
                value={size}
                checked={isSelected}
                onChange={() => onChange(size)}
                className="sr-only"
              />
              <span className="font-medium">{size}</span>
              <span className="text-[#6f6a64] tabular-nums">
                {currency}
                {sizePrice(product, size).toFixed(2)}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
