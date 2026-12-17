import type { MiniScene } from "../frame";
import { BIRD, TRAINER, drawSprite, fillPixels } from "../sprites";

export const miniPixel: MiniScene = (c, _w, _h, _d, t) => {
  const W = 120;
  const H = 96;
  const F = Math.floor(t / 400) % 2;
  ["#7fc8ff", "#92d1ff", "#a6daff", "#bae3ff", "#cdebff"].forEach((col, i) => {
    fillPixels(c, col, 0, i * 11, W, 11);
  });
  const cx0 = (Math.floor(t / 160) % (W + 30)) - 20;
  [
    [cx0, 9],
    [((cx0 + 66) % (W + 30)) - 20, 18],
  ].forEach((q) => {
    fillPixels(c, "#fff", q[0] + 2, q[1], 12, 2);
    fillPixels(c, "#fff", q[0], q[1] + 2, 18, 3);
    fillPixels(c, "#e2f1ff", q[0] + 1, q[1] + 5, 16, 1);
  });
  for (let x = 0; x < W; x++) {
    const hy = 48 + Math.round(3 * Math.sin(x / 9) + 2 * Math.sin(x / 4.3));
    fillPixels(c, "#5ea860", x, hy, 1, 58 - hy);
  }
  fillPixels(c, "#7ac35a", 0, 58, W, 38);
  for (let y = 58; y < H; y++)
    for (let x2 = 0; x2 < W; x2++) if ((x2 * 7 + y * 13) % 11 === 0) fillPixels(c, "#68b04b", x2, y);
  for (let y2 = 58; y2 < H; y2++) {
    const a = Math.round(54 - (y2 - 58) * 0.6);
    const b = Math.round(66 + (y2 - 58) * 0.6);
    fillPixels(c, "#e6cf8c", a, y2, b - a, 1);
    fillPixels(c, "#c9ad62", a, y2);
    fillPixels(c, "#c9ad62", b - 1, y2);
  }
  fillPixels(c, "#7a4a2a", 9, 44, 4, 16);
  fillPixels(c, "#2f7a3a", 3, 30, 16, 6);
  fillPixels(c, "#2f7a3a", 1, 36, 20, 8);
  fillPixels(c, "#2f7a3a", 4, 44, 14, 3);
  fillPixels(c, "#3f9a48", 5, 32, 8, 4);
  fillPixels(c, "#3f9a48", 3, 38, 10, 3);
  [
    [82, 70],
    [92, 76],
    [102, 68],
    [108, 82],
    [18, 78],
    [26, 86],
    [96, 88],
  ].forEach((g, i) => {
    const o = (F + i) % 2 ? 1 : 0;
    for (let k = 0; k < 3; k++) {
      fillPixels(c, "#2f7a3a", g[0] + k * 3 + o, g[1], 1, 4);
      fillPixels(c, "#2f7a3a", g[0] + k * 3 + 1, g[1] + 1, 1, 3);
      fillPixels(c, "#9ad66b", g[0] + k * 3 + o, g[1] - 1);
    }
  });
  drawSprite(c, TRAINER, 32, 66 + F, false);
  drawSprite(c, BIRD, 74, 76 - ((F + 1) % 2), true);
  if (F) {
    fillPixels(c, "#1a1c2c", 77, 66, 1, 4);
    fillPixels(c, "#1a1c2c", 77, 71);
  }
};
