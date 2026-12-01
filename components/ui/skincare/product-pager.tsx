import { ChevronLeft, ChevronRight } from "lucide-react";

const BUTTON_CLASS =
  "grid size-9 place-items-center rounded-[10px] transition-colors duration-100 hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-[#111111] active:bg-black/[0.07]";

type ProductPagerProps = { index: number; total: number; onGo: (direction: 1 | -1) => void };

/** Posición en la colección y paso al producto anterior o siguiente. */
export function ProductPager({ index, total, onGo }: ProductPagerProps) {
  return (
    <div className="-mr-2.5 flex items-center gap-0.5 text-[14px] text-[#6f6a64]">
      <button
        type="button"
        onClick={() => onGo(-1)}
        aria-label="Previous product"
        className={`${BUTTON_CLASS} text-[#111111]`}
      >
        <ChevronLeft className="size-4" strokeWidth={2} />
      </button>
      <span className="min-w-[52px] text-center tabular-nums">
        {index + 1} / {total}
      </span>
      <button
        type="button"
        onClick={() => onGo(1)}
        aria-label="Next product"
        className={`${BUTTON_CLASS} text-[#111111]`}
      >
        <ChevronRight className="size-4" strokeWidth={2} />
      </button>
    </div>
  );
}
