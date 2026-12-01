/** Ancho medio de un carácter respecto al tamaño de letra, en la fuente del sistema. */
const CHARACTER_WIDTH = 0.53;
const LINE_HEIGHT = 1.32;
const FONT_STEP = 0.05;

/** Parte el texto en líneas sin cortar palabras. */
export const wrapText = (text: string, maxCharacters: number): string[] =>
  text.split(" ").reduce<string[]>((lines, word) => {
    const last = lines.at(-1);
    if (last === undefined || last.length + word.length + 1 > maxCharacters) return [...lines, word];
    return [...lines.slice(0, -1), `${last} ${word}`];
  }, []);

type FitOptions = { width: number; height: number; maxFontSize: number; minFontSize: number };

/** Mayor tamaño de letra con el que los párrafos (y un renglón entre ellos) caben en la caja. */
export const fitParagraphs = (paragraphs: string[], { width, height, maxFontSize, minFontSize }: FitOptions) => {
  const layout = (fontSize: number) => {
    const maxCharacters = Math.floor(width / (fontSize * CHARACTER_WIDTH));
    const blocks = paragraphs.map((paragraph) => wrapText(paragraph, maxCharacters));
    const rows = blocks.reduce((total, lines) => total + lines.length, 0) + (blocks.length - 1) * 0.6;
    return { fontSize, lineHeight: fontSize * LINE_HEIGHT, blocks, totalHeight: rows * fontSize * LINE_HEIGHT };
  };
  let result = layout(maxFontSize);
  while (result.totalHeight > height && result.fontSize - FONT_STEP >= minFontSize) {
    result = layout(result.fontSize - FONT_STEP);
  }
  return result;
};

/** Anchos de las barras de un código decorativo, siempre iguales para el mismo producto. */
export const barcodeWidths = (seed: string, count: number): number[] => {
  let hash = [...seed].reduce((value, character) => (value * 31 + character.charCodeAt(0)) >>> 0, 7);
  return Array.from({ length: count }, () => {
    hash = (hash * 1103515245 + 12345) >>> 0;
    return 1 + ((hash >>> 16) % 3);
  });
};
