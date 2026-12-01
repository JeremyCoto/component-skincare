import { BRAND } from "@/lib/skincare/brand";
import { hexRgb, toCss } from "@/lib/skincare/color";
import { barcodeWidths, fitParagraphs } from "@/lib/skincare/print-layout";
import type { Product, Shape } from "@/types/skincare";

const BAR_COUNT = 27;
const PARAGRAPH_GAP = 0.6;

type ProductBackPrintProps = { product: Product; print: Shape["print"]; offset: number };

/** Parte de atrás del envase: ingredientes, modo de uso y código de barras. */
export function ProductBackPrint({ product, print, offset }: ProductBackPrintProps) {
  const centerX = print.x + print.w / 2;
  const isNarrow = print.w < 40;
  const brandSize = Math.min(4.6, print.w * 0.06);
  const barcodeHeight = Math.min(8, print.h * 0.11);
  const textTop = print.y + print.h * 0.1 + brandSize;
  const barcodeY = print.y + print.h * 0.95 - barcodeHeight;

  const { fontSize, lineHeight, blocks, totalHeight } = fitParagraphs(
    isNarrow ? [product.howTo] : [product.ingredients, product.howTo],
    {
      width: print.w * (isNarrow ? 0.62 : 0.72),
      height: barcodeY - textTop - print.h * 0.1,
      maxFontSize: Math.min(3.4, print.w * 0.05),
      minFontSize: 1.1,
    },
  );
  const firstBaseline = textTop + (barcodeY - textTop - totalHeight) / 2 + fontSize * 0.8;
  const rows = blocks.flatMap((lines, block) =>
    lines.map((text, index) => {
      const previous = blocks.slice(0, block).reduce((total, { length }) => total + length + PARAGRAPH_GAP, 0);
      return { text, y: firstBaseline + (previous + index) * lineHeight };
    }),
  );

  const widths = barcodeWidths(product.id, BAR_COUNT);
  const barcodeWidth = print.w * (isNarrow ? 0.5 : 0.34);
  const unit = barcodeWidth / widths.reduce((total, width) => total + width, 0);
  const bars = widths.map((width, index) => ({
    x: centerX - barcodeWidth / 2 + widths.slice(0, index).reduce((total, value) => total + value, 0) * unit,
    width: width * unit,
  }));

  return (
    <g transform={`translate(${offset} 0)`} fill={product.ink}>
      {print.paper && (
        <rect x={print.x} y={print.y} width={print.w} height={print.h} fill={toCss(hexRgb(product.label))} />
      )}
      <text
        x={centerX}
        y={print.y + print.h * 0.07 + brandSize * 0.7}
        fontSize={brandSize}
        fontWeight="600"
        letterSpacing={brandSize * 0.2}
        textAnchor="middle"
      >
        {BRAND}
      </text>
      {rows.map(({ text, y }) => (
        <text key={y} x={centerX} y={y} fontSize={fontSize} opacity="0.82" textAnchor="middle">
          {text}
        </text>
      ))}
      {bars.map(
        ({ x, width }, index) =>
          index % 2 === 0 && <rect key={x} x={x} y={barcodeY} width={width} height={barcodeHeight} opacity="0.85" />,
      )}
    </g>
  );
}
