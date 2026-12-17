import { LOCATIONS } from "../../data/locations";
import { seededRandom } from "../../lib/random";
import type { SceneFrame } from "../frame";
import { GLYPHS } from "../glyphs";

interface Flake {
  x: number;
  y: number;
  s: number;
  p: number;
}
let SNOW: Flake[] = [];

export function resetRunes(W: number, H: number): void {
  const r = seededRandom(17);
  SNOW = Array.from({ length: 110 }, () => ({ x: r() * W, y: r() * H, s: 0.5 + r() * 1.6, p: r() * 6 }));
}

export function drawRunes(f: SceneFrame): void {
  const { ctx: c, width: W, height: H, dpr: d, time: t, points, selected: sel, still } = f;
  const m = Math.min(W, H);
  const P = points.map((p) => {
    return [p[0] * d, p[1] * d];
  });
  const g = c.createRadialGradient(W / 2, H * 0.5, 0, W / 2, H * 0.5, Math.max(W, H) * 0.7);
  g.addColorStop(0, "#1c2d35");
  g.addColorStop(1, "#0a1013");
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  const C = P[0];
  const R = m * 0.4;
  const rot = still ? 0 : t / 30000;
  c.save();
  c.translate(C[0], C[1]);
  c.rotate(rot);
  c.strokeStyle = "rgba(212,167,79,.16)";
  c.lineWidth = d;
  c.beginPath();
  c.arc(0, 0, R, 0, 6.283);
  c.stroke();
  c.beginPath();
  c.arc(0, 0, R * 0.9, 0, 6.283);
  c.stroke();
  GLYPHS.forEach((q) => {
    c.save();
    c.rotate(q[0]);
    c.beginPath();
    c.moveTo(R * 0.91, -4 * d);
    c.lineTo(R * 0.99, -4 * d);
    c.moveTo(R * 0.93, -4 * d);
    c.lineTo(R * 0.93 + (q[1] * 8 - 4) * d, 4 * d);
    if (q[2] > 0.5) {
      c.moveTo(R * 0.95, 0);
      c.lineTo(R * 0.97, (q[3] * 8 - 4) * d);
    }
    c.stroke();
    c.restore();
  });
  c.restore();
  function curve(a: number[], b: number[], x1: number, y1: number, w: number, col: string) {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(a[0], a[1]);
    c.quadraticCurveTo(x1, y1, b[0], b[1]);
    c.stroke();
  }
  const base = [W / 2, H];
  for (let k = -2; k <= 2; k++)
    curve(
      [base[0] + k * 7 * d, base[1]],
      [C[0] + k * 3 * d, C[1] + 8 * d],
      base[0] + k * 16 * d,
      H * 0.75,
      5 * d,
      "#2a3940",
    );
  curve(base, [C[0], C[1] + 8 * d], W / 2, H * 0.75, 1.2 * d, "rgba(212,167,79,.35)");
  LOCATIONS.forEach((l, i) => {
    if (!l.isProject) return;
    const p = P[i];
    curve(C, p, (C[0] + p[0]) / 2, Math.min(C[1], p[1]) - H * 0.06, 4 * d, "#2a3940");
    curve(C, p, (C[0] + p[0]) / 2, Math.min(C[1], p[1]) - H * 0.06, d, "rgba(212,167,79,.4)");
  });
  LOCATIONS.forEach((l, i) => {
    if (l.isProject || !i) return;
    const p = P[i];
    const s = [W / 2, H * 0.86];
    curve(s, p, p[0], H * 0.98, 3.5 * d, "#2a3940");
    curve(s, p, p[0], H * 0.98, d, "rgba(143,195,217,.35)");
  });
  P.forEach((p, i) => {
    const on = i === sel;
    c.save();
    c.translate(p[0], p[1]);
    if (on) {
      c.shadowColor = "#d4a74f";
      c.shadowBlur = 18 * d;
    }
    c.strokeStyle = on ? "rgba(212,167,79,.95)" : "rgba(212,167,79,.4)";
    c.lineWidth = 1.4 * d;
    c.beginPath();
    c.arc(0, 0, 22 * d, 0, 6.283);
    c.stroke();
    c.rotate((still ? 0 : t / 2400) * (i % 2 ? 1 : -1));
    for (let q = 0; q < 12; q++) {
      c.rotate(Math.PI / 6);
      c.beginPath();
      c.moveTo(26 * d, 0);
      c.lineTo((q % 3 ? 29 : 33) * d, 0);
      c.stroke();
    }
    c.restore();
  });
  if (!still)
    SNOW.forEach((s) => {
      s.y += 0.5 * d * s.s;
      s.x += Math.sin(t / 1200 + s.p) * 0.4 * d;
      if (s.y > H) {
        s.y = -4;
        s.x = Math.random() * W;
      }
      c.fillStyle = `rgba(232,238,240,${0.25 + s.s * 0.25})`;
      c.beginPath();
      c.arc(s.x, s.y, s.s * d * 0.7, 0, 6.283);
      c.fill();
    });
  const v = c.createRadialGradient(W / 2, H / 2, m * 0.4, W / 2, H / 2, Math.max(W, H) * 0.75);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,.55)");
  c.fillStyle = v;
  c.fillRect(0, 0, W, H);
}
