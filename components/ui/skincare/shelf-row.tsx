import { ENTER_PRODUCT_DELAY, ENTER_PRODUCT_START, ENTER_ROW_DELAY } from "@/lib/skincare/motion";
import type { Product } from "@/types/skincare";
import { ProductItem } from "./product-item";
import { Shelf } from "./shelf";

type ShelfRowProps = {
  row: number;
  label: string;
  products: Product[];
  currency: string;
  awayIds: string[];
  onOpen: (id: string) => void;
  registerButton: (id: string, button: HTMLButtonElement | null) => void;
};

export function ShelfRow({ row, label, products, currency, awayIds, onOpen, registerButton }: ShelfRowProps) {
  const rowDelay = row * ENTER_ROW_DELAY;

  return (
    <section aria-label={label} className="relative mb-14">
      <div className="relative z-10 grid grid-cols-4 items-end gap-3 px-3 sm:gap-8 sm:px-8">
        {products.map((product, column) => (
          <ProductItem
            key={product.id}
            product={product}
            enterDelay={rowDelay + ENTER_PRODUCT_START + column * ENTER_PRODUCT_DELAY}
            currency={currency}
            isAway={awayIds.includes(product.id)}
            onOpen={onOpen}
            registerButton={registerButton}
          />
        ))}
      </div>
      <Shelf enterDelay={rowDelay} />
      <div className="mt-5 grid grid-cols-4 gap-3 px-3 sm:gap-8 sm:px-8">
        {products.map((product) => (
          <div key={product.id} className="text-center">
            <div className="text-[13px] leading-tight font-medium sm:text-[14px]">{product.short}</div>
            <div className="mt-0.5 text-[12px] text-[#6f6a64] tabular-nums sm:text-[13px]">
              {currency}
              {product.price}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
