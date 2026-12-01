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

/** Vuelo a la bolsa: la altura se adelanta a la horizontal para trazar un arco. */
export const FLIGHT_DURATION = 0.75;
export const FLIGHT_EASE_X = [0.5, 0, 0.2, 1] as const;
export const FLIGHT_EASE_Y = [0.2, 0.6, 0.2, 1] as const;
/** Alto de la miniatura al entrar en la bolsa, en píxeles. */
export const FLIGHT_END_HEIGHT = 26;

/** Cifras del precio. */
export const DIGIT_TRANSITION = { type: "spring", bounce: 0, duration: 0.6 } as const;

/** Hover y foco en la repisa: cuánto sube el producto, en unidades del dibujo (200 de ancho). */
export const LIFT_DISTANCE = 5;
export const LIFT_SPRING = { stiffness: 260, damping: 32 } as const;

/** Luz que sigue al puntero: suave y sin rebote. */
export const LIGHT_SPRING = { stiffness: 110, damping: 24 } as const;
/** Recorrido de los reflejos (respecto al ancho del envase) y del degradado de la tapa. */
export const LIGHT_TRAVEL = 0.05;
export const LIGHT_CAP_SHIFT = 0.08;

/**
 * Líquido: inclinación (en unidades del dibujo) por cada vuelta por segundo y su límite.
 * Es el único spring con una leve oscilación, como la de un líquido real.
 */
export const LIQUID_TILT_PER_TURN = 3.2;
export const LIQUID_MAX_TILT = 5;
export const LIQUID_SPRING = { stiffness: 90, damping: 8, mass: 1 } as const;

/** Paso entre productos: distancia del envase y del texto, y gesto mínimo para cambiar. */
export const STAGE_TRAVEL = 220;
export const PANEL_TRAVEL = 20;
export const SWIPE_DISTANCE = 56;

/** Entrada de la repisa, en milisegundos: las filas y, dentro de cada una, los productos. */
export const ENTER_ROW_DELAY = 70;
export const ENTER_PRODUCT_DELAY = 45;
export const ENTER_PRODUCT_START = 110;
