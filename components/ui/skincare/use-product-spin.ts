"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { animate, useMotionValue, useReducedMotion } from "motion/react";
import { ARRIVAL_SPIN, DRAG_DECELERATION, DRAG_PX_PER_TURN, DRAG_SAMPLES, DRAG_SETTLE } from "@/lib/skincare/motion";

type Sample = { x: number; t: number };
type Drag = { x: number; turns: number; samples: Sample[] };

/** Velocidad del puntero en px/s a partir de las últimas muestras. */
const pointerVelocity = (samples: Sample[]) => {
  const first = samples[0];
  const last = samples[samples.length - 1];
  return last.t > first.t ? ((last.x - first.x) / (last.t - first.t)) * 1000 : 0;
};

/** Giro del envase: una vuelta al llegar y arrastre con inercia que termina mirando al frente. */
export function useProductSpin() {
  const reduceMotion = useReducedMotion();
  const spin = useMotionValue(0);
  const drag = useRef<Drag | null>(null);

  useEffect(() => {
    if (reduceMotion) return;
    const arrival = animate(spin, 1, ARRIVAL_SPIN);
    return () => arrival.stop();
  }, [spin, reduceMotion]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    spin.stop();
    drag.current = {
      x: event.clientX,
      turns: spin.get(),
      samples: [{ x: event.clientX, t: event.timeStamp }],
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current) return;
    spin.set(current.turns - (event.clientX - current.x) / DRAG_PX_PER_TURN);
    const samples = [...current.samples, { x: event.clientX, t: event.timeStamp }].slice(-DRAG_SAMPLES);
    drag.current = { ...current, samples };
  };

  const onPointerEnd = () => {
    const current = drag.current;
    drag.current = null;
    if (!current) return;
    const velocity = -pointerVelocity(current.samples) / DRAG_PX_PER_TURN;
    const projected = spin.get() + ((velocity / 1000) * DRAG_DECELERATION) / (1 - DRAG_DECELERATION);
    animate(spin, Math.round(projected), { ...DRAG_SETTLE, velocity });
  };

  return {
    spin,
    dragHandlers: { onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd },
  };
}
