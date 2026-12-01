"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { animate, useMotionValue, useReducedMotion } from "motion/react";
import {
  ARRIVAL_SPIN,
  DRAG_DECELERATION,
  DRAG_PX_PER_TURN,
  DRAG_SAMPLES,
  DRAG_SETTLE,
  SPRING,
} from "@/lib/skincare/motion";
import type { Direction } from "@/types/navigation";

type Sample = { x: number; t: number };
type Drag = { x: number; turns: number; samples: Sample[] };

/** Velocidad del puntero en px/s a partir de las últimas muestras. */
const pointerVelocity = (samples: Sample[]) => {
  const first = samples[0];
  const last = samples[samples.length - 1];
  return last.t > first.t ? ((last.x - first.x) / (last.t - first.t)) * 1000 : 0;
};

/** Redondea a la media vuelta más cercana: frente o parte de atrás. */
const snapToSide = (turns: number) => Math.round(turns * 2) / 2;

const isBackSide = (turns: number) => Math.abs(snapToSide(turns) % 1) === 0.5;

/** Giro del envase: una vuelta al llegar, arrastre con inercia y cambio entre frente y parte de atrás. */
export function useProductSpin(productId: string, direction: Direction, isClosing: boolean) {
  const reduceMotion = useReducedMotion();
  const spin = useMotionValue(0);
  const drag = useRef<Drag | null>(null);

  /** Posición en la que termina el giro en curso. */
  const target = useRef(0);
  // Lado elegido, no el que se ve mientras gira. Cada producto empieza de frente.
  const [side, setSide] = useState({ productId, isBack: false });
  const isBack = side.productId === productId && side.isBack;

  useEffect(() => {
    // Cada producto llega con una vuelta y termina mirando al frente, en el sentido del cambio.
    const turns = spin.get();
    const front = direction < 0 ? Math.ceil(turns) - 1 : Math.floor(turns) + 1;
    target.current = reduceMotion ? 0 : front;
    if (reduceMotion) {
      spin.jump(0);
      return;
    }
    const arrival = animate(spin, front, direction === 0 ? ARRIVAL_SPIN : { ...ARRIVAL_SPIN, delay: 0 });
    return () => arrival.stop();
  }, [spin, reduceMotion, productId, direction]);

  useEffect(() => {
    // Vuelve a la repisa mirando al frente, sin saltos al llegar.
    if (!isClosing) return;
    const front = Math.round(spin.get());
    if (reduceMotion) {
      spin.jump(front);
      return;
    }
    const homecoming = animate(spin, front, SPRING);
    return () => homecoming.stop();
  }, [spin, reduceMotion, isClosing]);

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
    target.current = snapToSide(projected);
    setSide({ productId, isBack: isBackSide(target.current) });
    animate(spin, target.current, { ...DRAG_SETTLE, velocity });
  };

  const flip = () => {
    target.current += 0.5;
    setSide({ productId, isBack: isBackSide(target.current) });
    if (reduceMotion) spin.jump(target.current);
    else animate(spin, target.current, DRAG_SETTLE);
  };

  return {
    spin,
    isBack,
    flip,
    dragHandlers: { onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd },
  };
}
