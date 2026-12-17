export type Palette = Record<string, string>;

const PAL: Palette = {
  K: "#1a1c2c",
  C: "#d83a3a",
  W: "#ffffff",
  H: "#5a3a22",
  S: "#f4c9a0",
  B: "#3b5dc9",
  P: "#333c57",
  O: "#f28c28",
  Y: "#ffd27a",
};
export const TRAINER = [
  "...KKKKKK...",
  "..KCCCCCCK..",
  ".KCCCCCWCCK.",
  ".KKKKKKKKKK.",
  "..KHSSSSHK..",
  "..KSKSSKSK..",
  "..KSSSSSSK..",
  "...KSSSSK...",
  "..KBBBBBBK..",
  ".KBBBWWBBBK.",
  ".KSBBBBBBSK.",
  ".KSBBBBBBSK.",
  "..KPPPPPPK..",
  "..KPPKKPPK..",
  "..KPPK.KPPK.",
  "..KKKK.KKKK.",
];
export const BIRD = [
  "....KKK.....",
  "...KOOOK....",
  "..KOOOOOK...",
  ".KOOOOKWOK..",
  "KYYOOOOOOOK.",
  ".KOOYYYOOOOK",
  "..KOYYYYYOOK",
  "..KOOYYYOOK.",
  "...KOOOOKK..",
  "....KKKK....",
];
export function drawSprite(
  c: CanvasRenderingContext2D,
  rows: string[],
  x: number,
  y: number,
  flip: boolean,
): void {
  const w = rows[0].length;
  rows.forEach((r, j) => {
    for (let i = 0; i < w; i++) {
      const col = PAL[r[i]];
      if (col) {
        c.fillStyle = col;
        c.fillRect(Math.round(x) + (flip ? w - 1 - i : i), Math.round(y) + j, 1, 1);
      }
    }
  });
}
export function fillPixels(
  c: CanvasRenderingContext2D,
  col: string,
  x: number,
  y: number,
  w = 1,
  h = 1,
): void {
  c.fillStyle = col;
  c.fillRect(x, y, w, h);
}
export function spriteToSvg(rows: string[], pal: Palette, s: number): string {
  let r = "";
  const w = rows[0].length;
  const h = rows.length;
  rows.forEach((row, y) => {
    for (let x = 0; x < w; x++) {
      const c = pal[row[x]];
      if (c) r += `<rect x='${x}' y='${y}' width='1' height='1' fill='${c}'/>`;
    }
  });
  return `<svg xmlns='http://www.w3.org/2000/svg' width='${w * s}' height='${h * s}' viewBox='0 0 ${w} ${h}' shape-rendering='crispEdges'>${r}</svg>`;
}
