/** Spring con amortiguamiento crítico, igual de ida y de vuelta. */
export const SPRING = { type: "spring", bounce: 0, duration: 0.55 } as const;
export const FADE = { duration: 0.3 } as const;
export const PANEL_TRANSITION = { ...SPRING, delay: 0.05 } as const;
export const PANEL_OFFSET = 24;

/** Vuelta completa del estampado cuando el producto llega a su página. */
export const ARRIVAL_SPIN = { duration: 1.1, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 } as const;

/** Arrastre: píxeles por vuelta, muestras para la velocidad y proyección de la inercia. */
export const DRAG_PX_PER_TURN = 380;
export const DRAG_SAMPLES = 5;
export const DRAG_DECELERATION = 0.998;
export const DRAG_SETTLE = { type: "spring", bounce: 0, duration: 0.9 } as const;

export const BAG_BUMP_KEYFRAMES: Keyframe[] = [
  { transform: "scale(1)" },
  { transform: "scale(1.18)" },
  { transform: "scale(1)" },
];
export const BAG_BUMP_OPTIONS: KeyframeAnimationOptions = { duration: 320, easing: "ease-out" };
export const ADDED_LABEL_MS = 1800;

/** Panel de la bolsa: el mismo spring, sin rebote. */
export const BAG_PANEL_TRANSITION = { type: "spring", bounce: 0, duration: 0.5 } as const;
