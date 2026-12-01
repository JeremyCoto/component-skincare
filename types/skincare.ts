import type { ReactNode } from "react";

export type Kind = "jar" | "tube" | "pump" | "dropper" | "perfume" | "mist" | "bottle" | "stick" | "lip";

export type Product = {
  id: string;
  kind: Kind;
  name: string;
  /** Nombre impreso en el envase, con una segunda línea opcional. */
  short: string;
  sub?: string;
  category: string;
  /** Colores del cuerpo, la tapa, la etiqueta y la tinta. */
  color: string;
  cap: string;
  label: string;
  ink: string;
  /** Vidrio translúcido y color del contenido. */
  glass?: boolean;
  liquid?: string;
  price: number;
  compareAt?: number;
  sizes: string[];
  rating: number;
  reviews: number;
  tagline: string;
  description: string;
  benefits: string[];
  ingredients: string;
  howTo: string;
};

export type ProductShelfProps = {
  products?: Product[];
  currency?: string;
  className?: string;
  children?: ReactNode;
};

export type Box = { x: number; y: number; w: number; h: number };

/** Envase en un viewBox de 200 × 300; todos se apoyan en y = 286. */
export type Shape = {
  body: string;
  box: Box;
  /** Zona impresa. `paper` la coloca sobre una etiqueta de papel. */
  print: Box & { paper?: boolean };
  /** Nivel del líquido en envases translúcidos. */
  fill?: number;
  /** Tubo interior en envases translúcidos con bomba o spray. */
  tube?: boolean;
  /** Tapa; recibe el prefijo de los ids de degradado. */
  cap: (id: string) => ReactNode;
};
