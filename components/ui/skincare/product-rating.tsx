import { Star } from "lucide-react";
import type { Product } from "@/types/skincare";

const STARS = [0, 1, 2, 3, 4];
const STAR_FILL = "#111111";

export function ProductRating({ product }: { product: Product }) {
  return (
    <div className="mt-3 flex items-center gap-1.5 text-[14px] text-[#6f6a64]">
      <span role="img" className="flex text-[#111111]" aria-label={`Rated ${product.rating} out of 5`}>
        {STARS.map((star) => (
          <Star
            key={star}
            className="size-[14px]"
            fill={star < Math.round(product.rating) ? STAR_FILL : "transparent"}
            strokeWidth={1.4}
          />
        ))}
      </span>
      {product.rating.toFixed(1)} · {product.reviews.toLocaleString()} ratings
    </div>
  );
}
