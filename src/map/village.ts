import { LOCATIONS, type Location } from "../data/locations";
import { BIRD, TRAINER, drawSprite, fillPixels } from "../scenes/sprites";

export const VILLAGE_WIDTH = 240;
export const VILLAGE_HEIGHT = 104;

let listeners: { onEnter: (location: Location) => void; onArrive: () => void } = {
  onEnter: () => {},
  onArrive: () => {},
};

/* Grade: 0 grama, 1 caminho, 2 árvore, 3 casa, 4 água, 5 porta. */
const GW = 30;
const GH = 13;
const grid: number[][] = [];
const doors: Record<string, Location> = {};
for (let y = 0; y < GH; y++) {
  grid.push([]);
  for (let x = 0; x < GW; x++) grid[y].push(x === 0 || y === 0 || x === GW - 1 || y === GH - 1 ? 2 : 0);
}
for (let x = 1; x < GW - 1; x++) {
  grid[5][x] = 1;
  grid[11][x] = 1;
}
for (let y = 5; y < 12; y++) {
  [1, 8, 15, 22].forEach((x) => {
    grid[y][x] = 1;
  });
}
for (let y = 6; y < 8; y++) for (let x = 2; x < 7; x++) grid[y][x] = 4;
[
  [7, 7],
  [14, 7],
  [21, 7],
  [28, 7],
].forEach((p) => {
  grid[p[1]][p[0]] = 2;
});
LOCATIONS.forEach((l) => {
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) grid[l.hy + j][l.hx + i] = 3;
  grid[l.hy + 2][l.hx + 1] = 5;
  doors[`${l.hx + 1},${l.hy + 2}`] = l;
});
const PL = {
  x: 15,
  y: 5,
  fx: 15,
  fy: 5,
  from: [15, 5],
  t0: 0,
  moving: false,
  flip: false,
  bx: 14,
  by: 5,
  hop: 0,
};
export function step(dx: number, dy: number): void {
  if (PL.moving) return;
  const nx = PL.x + dx;
  const ny = PL.y + dy;
  const g = grid[ny]?.[nx];
  if (dx) PL.flip = dx < 0;
  if (g === 2 || g === 3 || g === 4 || g === undefined) {
    PL.hop = performance.now();
    return;
  }
  PL.bx = PL.x;
  PL.by = PL.y;
  PL.from = [PL.x, PL.y];
  PL.x = nx;
  PL.y = ny;
  PL.t0 = performance.now();
  PL.moving = true;
}
function arrive() {
  PL.moving = false;
  PL.fx = PL.x;
  PL.fy = PL.y;
  const d = doors[`${PL.x},${PL.y}`];
  if (d) {
    PL.bx = PL.x;
    PL.by = PL.y + 1;
    PL.y += 1;
    PL.fy = PL.y;
    listeners.onEnter(d);
  }
  listeners.onArrive();
}
export function facing(): Location | null {
  return doors[`${PL.x},${PL.y - 1}`] || null;
}
function house(c: CanvasRenderingContext2D, l: Location) {
  const X = l.hx * 8;
  const Y = l.hy * 8;
  const K = "#1a1c2c";
  fillPixels(c, K, X + 1, Y, 22, 1);
  fillPixels(c, l.roof, X + 1, Y + 1, 22, 9);
  fillPixels(c, K, X, Y + 1, 1, 10);
  fillPixels(c, K, X + 23, Y + 1, 1, 10);
  for (let r = Y + 2; r < Y + 10; r += 2) fillPixels(c, "rgba(0,0,0,.18)", X + 1, r, 22, 1);
  fillPixels(c, K, X, Y + 10, 24, 1);
  fillPixels(c, "#f4ecd8", X + 1, Y + 11, 22, 12);
  fillPixels(c, K, X, Y + 11, 1, 13);
  fillPixels(c, K, X + 23, Y + 11, 1, 13);
  fillPixels(c, K, X, Y + 23, 24, 1);
  [
    [X + 3, Y + 13],
    [X + 16, Y + 13],
  ].forEach((w) => {
    fillPixels(c, K, w[0], w[1], 5, 5);
    fillPixels(c, "#9fd3ff", w[0] + 1, w[1] + 1, 3, 3);
  });
  fillPixels(c, K, X + 9, Y + 14, 6, 10);
  fillPixels(c, "#7a4a2a", X + 10, Y + 15, 4, 8);
  fillPixels(c, "#f7d04a", X + 13, Y + 19);
  const f = facing();
  if (f === l) {
    fillPixels(c, "#f7d04a", X + 11, Y + 11 - (Math.floor(performance.now() / 300) % 2), 2, 2);
  }
}
export function drawVillage(c: CanvasRenderingContext2D, t: number, still: boolean): void {
  const F = Math.floor(t / 500) % 2;
  if (PL.moving) {
    const k = still ? 1 : Math.min(1, (t - PL.t0) / 150);
    PL.fx = PL.from[0] + (PL.x - PL.from[0]) * k;
    PL.fy = PL.from[1] + (PL.y - PL.from[1]) * k;
    if (k >= 1) arrive();
  }
  fillPixels(c, "#7ac35a", 0, 0, VILLAGE_WIDTH, VILLAGE_HEIGHT);
  for (let y = 0; y < VILLAGE_HEIGHT; y++)
    for (let x = 0; x < VILLAGE_WIDTH; x++) if ((x * 7 + y * 13) % 11 === 0) fillPixels(c, "#68b04b", x, y);
  for (let gy = 0; gy < GH; gy++)
    for (let gx = 0; gx < GW; gx++) {
      const g = grid[gy][gx];
      const X = gx * 8;
      const Y = gy * 8;
      if (g === 1 || g === 5) {
        fillPixels(c, "#e6cf8c", X, Y, 8, 8);
        if ((gx + gy) % 3 === 0) fillPixels(c, "#d4ba72", X + 2, Y + 3, 2, 1);
      } else if (g === 4) {
        fillPixels(c, "#4aa3df", X, Y, 8, 8);
        fillPixels(c, "#9fd3ff", X + ((F + gx) % 2 ? 1 : 4), Y + 3, 3, 1);
      } else if (g === 0 && (gx * 31 + gy * 17) % 9 === 0) {
        fillPixels(c, "#f7d04a", X + 3, Y + 3, 2, 2);
        fillPixels(c, "#fff", X + 5, Y + 5);
      } else if (g === 2) {
        fillPixels(c, "#2f7a3a", X + 1, Y, 6, 6);
        fillPixels(c, "#2f7a3a", X, Y + 1, 8, 4);
        fillPixels(c, "#3f9a48", X + 2, Y + 1, 3, 2);
        fillPixels(c, "#7a4a2a", X + 3, Y + 6, 2, 2);
      }
    }
  LOCATIONS.forEach((l) => {
    house(c, l);
  });
  const bump = !still && t - PL.hop < 160 ? (PL.flip ? 1 : -1) : 0;
  const hop = PL.moving && !still ? -Math.round(Math.sin(Math.min(1, (t - PL.t0) / 150) * Math.PI) * 2) : 0;
  const bob = !PL.moving && F && !still ? 1 : 0;
  drawSprite(c, BIRD, PL.bx * 8 - 2, PL.by * 8 - 3 - bob, !PL.flip);
  drawSprite(c, TRAINER, PL.fx * 8 - 2 + bump, PL.fy * 8 - 9 + hop, PL.flip);
}

export function isMoving(): boolean {
  return PL.moving;
}

/** Avisa quando o personagem chega a um quadrado e quando entra por uma porta. */
export function onVillage(next: typeof listeners): void {
  listeners = next;
}
