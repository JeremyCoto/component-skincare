import type { RefObject } from "react";
import { ChevronLeft } from "lucide-react";

type BackButtonProps = { buttonRef: RefObject<HTMLButtonElement | null>; onClick: () => void };

export function BackButton({ buttonRef, onClick }: BackButtonProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      className="-ml-1.5 mb-6 inline-flex items-center gap-0.5 rounded-md px-1.5 py-1 text-[15px] text-[#111111] underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-[#111111]"
    >
      <ChevronLeft className="size-4" strokeWidth={2.2} /> Shelf
    </button>
  );
}
