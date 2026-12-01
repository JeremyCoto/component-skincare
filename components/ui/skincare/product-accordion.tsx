"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SPRING } from "@/lib/skincare/motion";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/skincare";

type Section = { title: string; body: ReactNode };

const productSections = (product: Product): Section[] => [
  {
    title: "Details",
    body: (
      <ul className="list-disc space-y-1 pl-5">
        {product.benefits.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
    ),
  },
  { title: "Ingredients", body: <p>{product.ingredients}</p> },
  { title: "How to use", body: <p>{product.howTo}</p> },
];

/** Secciones desplegables; como máximo hay una abierta. */
export function ProductAccordion({ product }: { product: Product }) {
  const [openTitle, setOpenTitle] = useState<string | null>("Details");

  return (
    <div className="mt-8 border-t border-[#d9d4cd]">
      {productSections(product).map(({ title, body }) => {
        const isOpen = openTitle === title;
        return (
          <div key={title} className="border-b border-[#d9d4cd]">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenTitle(isOpen ? null : title)}
              className="flex w-full items-center justify-between py-4 text-left text-[17px] font-semibold tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-[#111111]"
            >
              {title}
              <ChevronDown
                className={cn("size-[18px] text-[#6f6a64] transition-transform duration-300", isOpen && "rotate-180")}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={SPRING}
                  className="overflow-hidden"
                >
                  <div className="pb-5 text-[15px] leading-relaxed text-[#111111]/80">{body}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
