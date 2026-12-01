"use client";

import { sizePrice } from "@/lib/skincare/price";
import type { Product } from "@/types/skincare";
import { ProductAccordion } from "./product-accordion";
import { ProductRating } from "./product-rating";
import { PurchaseControls } from "./purchase-controls";
import { RollingPrice } from "./rolling-price";
import { SizePicker } from "./size-picker";

type ProductInfoProps = {
  product: Product;
  currency: string;
  size: string;
  onSizeChange: (size: string) => void;
  onAdd: (quantity: number) => void;
};

/** Textos, precio, tamaños, compra y detalles de un producto. */
export function ProductInfo({ product, currency, size, onSizeChange, onAdd }: ProductInfoProps) {
  const price = sizePrice(product, size);

  return (
    <>
      <div className="text-[14px] text-[#6f6a64]">{product.category}</div>
      <h2 className="mt-1 text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.022em]">
        {product.name}
      </h2>
      <p className="mt-2 text-[19px] leading-snug text-[#6f6a64]">{product.tagline}</p>
      <ProductRating product={product} />

      <div className="mt-6 flex items-baseline gap-2.5 tabular-nums">
        <span className="text-[24px] font-semibold tracking-[-0.01em]">
          <RollingPrice value={price} currency={currency} />
        </span>
        {/* Texto normal: el tachado no atraviesa las cifras animadas */}
        {product.compareAt && (
          <span className="text-[17px] text-[#8f8982] line-through">
            {currency}
            {(product.compareAt * (price / product.price)).toFixed(2)}
          </span>
        )}
      </div>
      <p className="mt-4 max-w-[54ch] text-[17px] leading-[1.47] tracking-[-0.01em] text-[#111111]/85">
        {product.description}
      </p>

      <SizePicker product={product} currency={currency} value={size} onChange={onSizeChange} />
      <PurchaseControls onAdd={onAdd} />

      <dl className="mt-6 grid gap-1 text-[14px] leading-snug">
        <div className="flex gap-2">
          <dt className="font-semibold">Delivery:</dt>
          <dd className="text-[#6f6a64]">Free, arrives in 2 to 3 days</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-semibold">Pickup:</dt>
          <dd className="text-[#6f6a64]">Ready today at most stores</dd>
        </div>
      </dl>

      <ProductAccordion product={product} />
    </>
  );
}
