import type { Product } from "@/types/skincare";
import { ProductItem } from "./product-item";
import { Shelf } from "./shelf";

type ShelfRowProps = {
  label: string;
  products: Product[];
  currency: string;
  openId: string | null;
  onOpen: (id: string) => void;
  registerButton: (id: string, button: HTMLButtonElement | null) => void;
};

export function ShelfRow({ label, products, currency, openId, onOpen, registerButton }: ShelfRowProps) {
  return (
    <section aria-label={label} className="relative mb-14">
      <div className="relative z-10 grid grid-cols-4 items-end gap-3 px-3 sm:gap-8 sm:px-8">
        {products.map((product) => (
          <ProductItem
            key={product.id}
            product={product}
            currency={currency}
            isOpen={openId === product.id}
            onOpen={onOpen}
            registerButton={registerButton}
          />
        ))}
      </div>
      <Shelf />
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
