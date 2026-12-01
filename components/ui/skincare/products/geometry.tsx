/** Rectángulo con esquinas redondeadas mediante curvas cuadráticas. */
export const roundedRect = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;

type RidgesProps = { x: number; y: number; w: number; h: number; step: number };

/** Estrías verticales finas de las tapas. */
export function Ridges({ x, y, w, h, step }: RidgesProps) {
  return (
    <g>
      {Array.from({ length: Math.floor(w / step) }, (_, i) => (
        <line
          key={i}
          x1={x + 1 + i * step}
          y1={y + 1.5}
          x2={x + 1 + i * step}
          y2={y + h - 1.5}
          stroke="#000"
          strokeOpacity={i % 2 ? 0.14 : 0.06}
          strokeWidth="1"
        />
      ))}
    </g>
  );
}
