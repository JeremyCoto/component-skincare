import { BRAND } from "@/lib/skincare/brand";
import { hexRgb, toCss } from "@/lib/skincare/color";
import type { Product, Shape } from "@/types/skincare";

type ProductPrintProps = { product: Product; print: Shape["print"]; offset: number; size: string };

/** Texto impreso en el envase (y su etiqueta de papel), desplazado en horizontal. */
export function ProductPrint({ product, print, offset, size }: ProductPrintProps) {
  const centerX = print.x + print.w / 2;
  const nameSize = Math.min(10.5, print.w * 0.12, (print.w * 1.12) / product.short.length);
  const subSize = Math.min(7, print.w * 0.08, (print.w * 1.25) / (product.sub ?? "").length);

  return (
    <g transform={`translate(${offset} 0)`}>
      {print.paper && (
        <rect x={print.x} y={print.y} width={print.w} height={print.h} fill={toCss(hexRgb(product.label))} />
      )}
      <text
        x={centerX}
        y={print.y + print.h * 0.2}
        fill={product.ink}
        fontSize={Math.min(6.5, print.w * 0.075)}
        fontWeight="600"
        letterSpacing={Math.min(1.6, print.w * 0.02)}
        textAnchor="middle"
      >
        {BRAND}
      </text>
      <text
        x={centerX}
        y={print.y + print.h * 0.46}
        fill={product.ink}
        fontSize={nameSize}
        fontWeight="500"
        letterSpacing="-0.15"
        textAnchor="middle"
      >
        {product.short}
      </text>
      {product.sub && (
        <text
          x={centerX}
          y={print.y + print.h * 0.62}
          fill={product.ink}
          fontSize={subSize}
          opacity="0.8"
          textAnchor="middle"
        >
          {product.sub}
        </text>
      )}
      <text
        x={centerX}
        y={print.y + print.h * 0.86}
        fill={product.ink}
        opacity="0.6"
        fontSize={Math.min(5.8, print.w * 0.07)}
        textAnchor="middle"
      >
        {size}
      </text>
    </g>
  );
}
