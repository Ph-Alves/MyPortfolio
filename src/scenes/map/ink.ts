import { LOCATIONS } from "../../data/locations";
import { seededRandom } from "../../lib/random";
import type { SceneFrame } from "../frame";
import { washi } from "../paper";

interface Wind {
  x: number;
  y: number;
  vx: number;
  vy: number;
  a: number;
}
interface Leaf {
  x: number;
  y: number;
  s: number;
  p: number;
}
interface Grass {
  x: number;
  h: number;
  p: number;
}
let WIND: Wind[] = [];
let LEAF: Leaf[] = [];
let GRASS: Grass[] = [];

export function resetInk(W: number, H: number, d: number): void {
  const r = seededRandom(11);
  WIND = Array.from({ length: 70 }, () => ({
    x: r() * W,
    y: r() * H,
    vx: 0,
    vy: 0,
    a: Math.floor(r() * 200),
  }));
  LEAF = Array.from({ length: 14 }, () => ({ x: r() * W, y: r() * H, s: 0.5 + r() * 0.8, p: r() * 6 }));
  GRASS = Array.from({ length: Math.ceil(W / (14 * d)) }, (_, g) => ({
    x: g * 14 * d + r() * 8 * d,
    h: (30 + r() * 50) * d,
    p: r() * 6,
  }));
}

function enso(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  col: string,
  a0: number,
  d: number,
) {
  c.strokeStyle = col;
  c.lineCap = "round";
  for (let k = 0; k < 36; k++) {
    const a = a0 + (k / 36) * Math.PI * 1.8;
    c.lineWidth = (1 + 3.2 * Math.sin((k / 36) * Math.PI)) * d;
    c.beginPath();
    c.arc(x, y, r, a, a + (Math.PI * 1.8) / 36 + 0.02);
    c.stroke();
  }
}
export function drawInk(f: SceneFrame): void {
  const { ctx: c, width: W, height: H, dpr: d, time: t, points: P, selected: sel, still } = f;
  const m = Math.min(W, H);
  c.fillStyle = c.createPattern(washi, "repeat")!;
  c.fillRect(0, 0, W, H);
  c.fillStyle = "rgba(184,50,42,.85)";
  c.beginPath();
  c.arc(W * 0.93, H * 0.6, m * 0.06, 0, Math.PI * 2);
  c.fill();
  for (let i = 0; i < 3; i++) {
    const base = H * (0.4 + i * 0.13);
    const amp = H * (0.12 - i * 0.025);
    const g = c.createLinearGradient(0, base - amp, 0, base + H * 0.18);
    g.addColorStop(0, `rgba(28,26,23,${0.1 + i * 0.08})`);
    g.addColorStop(1, "rgba(28,26,23,0)");
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(0, H);
    for (let x = 0; x <= W; x += 8 * d) {
      const u = (x / W) * 6.283;
      c.lineTo(
        x,
        base - amp * (0.6 * Math.sin(u * (1.2 + i * 0.5) + i * 2) + 0.4 * Math.sin(u * (3.3 + i) + i)),
      );
    }
    c.lineTo(W, H);
    c.fill();
  }
  function line(ids: number[]) {
    c.beginPath();
    ids.forEach((id, k) => {
      const p = P[id];
      k ? c.lineTo(p[0] * d, p[1] * d) : c.moveTo(p[0] * d, p[1] * d);
    });
    c.stroke();
  }
  c.strokeStyle = "rgba(28,26,23,.32)";
  c.lineWidth = 2 * d;
  c.setLineDash([10 * d, 8 * d]);
  const AP: number[] = [];
  LOCATIONS.forEach((l, i) => {
    if (l.isProject) AP.push(i);
  });
  line(AP);
  line([0, 4]);
  LOCATIONS.forEach((l, i) => {
    if (i && !l.isProject) line([0, i]);
  });
  c.setLineDash([]);
  GRASS.forEach((g) => {
    const sw = still ? 0 : Math.sin(t / 900 + g.p) * 7 * d;
    c.strokeStyle = "rgba(150,130,90,.55)";
    c.lineWidth = 1.4 * d;
    c.beginPath();
    c.moveTo(g.x, H);
    c.quadraticCurveTo(g.x + sw * 0.3, H - g.h * 0.5, g.x + sw, H - g.h);
    c.stroke();
    c.fillStyle = "rgba(214,198,160,.8)";
    c.beginPath();
    c.ellipse(g.x + sw, H - g.h, 2.2 * d, 7 * d, sw / 40, 0, Math.PI * 2);
    c.fill();
  });
  P.forEach((p, i) => {
    enso(c, p[0] * d, p[1] * d, 20 * d, i === sel ? "rgba(163,34,26,.9)" : "rgba(28,26,23,.55)", i * 1.3, d);
  });
  const T = P[sel];
  if (!still) {
    c.strokeStyle = "rgba(176,138,62,.6)";
    c.lineWidth = 1.4 * d;
    WIND.forEach((w) => {
      const dx = T[0] * d - w.x;
      const dy = T[1] * d - w.y;
      const dist = Math.hypot(dx, dy) || 1;
      const sp = 2.4 * d;
      const wob = Math.sin((w.a + t / 16) / 9) * 0.7;
      w.vx = w.vx * 0.92 + ((dx / dist) * sp - (dy / dist) * wob) * 0.08;
      w.vy = w.vy * 0.92 + ((dy / dist) * sp + (dx / dist) * wob) * 0.08;
      w.x += w.vx;
      w.y += w.vy;
      w.a++;
      if (dist < 26 * d || w.a > 320) {
        w.x = Math.random() < 0.5 ? 0 : W * Math.random();
        w.y = w.x === 0 ? H * Math.random() : Math.random() < 0.5 ? 0 : H;
        w.vx = w.vy = 0;
        w.a = 0;
      }
      c.beginPath();
      c.moveTo(w.x, w.y);
      c.lineTo(w.x - w.vx * 7, w.y - w.vy * 7);
      c.stroke();
    });
    LEAF.forEach((f) => {
      f.y += 0.6 * d * f.s;
      f.x += Math.sin(t / 700 + f.p) * 0.6 * d + 0.3 * d;
      if (f.y > H) {
        f.y = -10;
        f.x = Math.random() * W;
      }
      if (f.x > W) f.x = 0;
      c.save();
      c.translate(f.x, f.y);
      c.rotate(t / 600 + f.p);
      c.fillStyle = "rgba(184,50,42,.85)";
      c.beginPath();
      c.ellipse(0, 0, 4 * d * f.s + 1, 2 * d * f.s + 1, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    });
  }
}
