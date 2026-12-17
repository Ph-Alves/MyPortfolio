import { seededRandom } from "../../lib/random";
import type { MiniScene } from "../frame";
import { GLYPHS } from "../glyphs";

const MSN: number[][] = [];
(function () {
  const r = seededRandom(41);
  for (let i = 0; i < 50; i++) MSN.push([r(), r(), 0.4 + r()]);
})();
export const miniRunes: MiniScene = (c, W, H, d, t) => {
  const g = c.createRadialGradient(W / 2, H * 0.45, 0, W / 2, H * 0.45, W * 0.7);
  g.addColorStop(0, "#1f3440");
  g.addColorStop(1, "#080d10");
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  const C = [W / 2, H * 0.44];
  const R = H * 0.36;
  c.save();
  c.translate(C[0], C[1]);
  c.rotate(t / 9000);
  c.strokeStyle = "rgba(212,167,79,.35)";
  c.lineWidth = d;
  c.beginPath();
  c.arc(0, 0, R, 0, 6.283);
  c.stroke();
  c.beginPath();
  c.arc(0, 0, R * 0.88, 0, 6.283);
  c.stroke();
  GLYPHS.forEach((q) => {
    c.save();
    c.rotate(q[0]);
    c.beginPath();
    c.moveTo(R * 0.89, -3 * d);
    c.lineTo(R * 0.98, -3 * d);
    c.moveTo(R * 0.91, -3 * d);
    c.lineTo(R * 0.91 + (q[1] * 6 - 3) * d, 3 * d);
    if (q[2] > 0.5) {
      c.moveTo(R * 0.94, 0);
      c.lineTo(R * 0.96, (q[3] * 6 - 3) * d);
    }
    c.stroke();
    c.restore();
  });
  c.restore();
  function cv2(a: number[], b: number[], x1: number, y1: number, w: number, col: string) {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(a[0], a[1]);
    c.quadraticCurveTo(x1, y1, b[0], b[1]);
    c.stroke();
  }
  for (let k = -2; k <= 2; k++)
    cv2([W / 2 + k * 5 * d, H], [C[0] + k * 2 * d, C[1]], W / 2 + k * 10 * d, H * 0.75, 4 * d, "#2c3c43");
  const ends: number[][] = [];
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI * (0.85 - i * 0.175);
    ends.push([C[0] + Math.cos(a) * R * 0.78, C[1] + Math.sin(a) * R * 0.78]);
  }
  ends.forEach((e) => {
    cv2(C, e, (C[0] + e[0]) / 2, Math.min(C[1], e[1]) - H * 0.05, 3 * d, "#2c3c43");
    cv2(C, e, (C[0] + e[0]) / 2, Math.min(C[1], e[1]) - H * 0.05, d, "rgba(212,167,79,.55)");
  });
  [
    [0.2, 0.92],
    [0.5, 0.98],
    [0.8, 0.92],
  ].forEach((q) => {
    cv2([W / 2, H * 0.78], [q[0] * W, q[1] * H], q[0] * W, H * 0.8, 2.5 * d, "#2c3c43");
    cv2([W / 2, H * 0.78], [q[0] * W, q[1] * H], q[0] * W, H * 0.8, d, "rgba(143,195,217,.45)");
  });
  ends.forEach((e, i) => {
    const on = i === Math.floor(t / 900) % 5;
    c.save();
    if (on) {
      c.shadowColor = "#d4a74f";
      c.shadowBlur = 14 * d;
    }
    c.strokeStyle = on ? "#d4a74f" : "rgba(212,167,79,.5)";
    c.lineWidth = 1.4 * d;
    c.beginPath();
    c.arc(e[0], e[1], 7 * d, 0, 6.283);
    c.stroke();
    c.restore();
  });
  c.save();
  c.translate(C[0], C[1]);
  c.rotate(Math.PI / 4);
  c.shadowColor = "#d4a74f";
  c.shadowBlur = 18 * d;
  c.fillStyle = "#d4a74f";
  c.fillRect(-6 * d, -6 * d, 12 * d, 12 * d);
  c.restore();
  MSN.forEach((s) => {
    const y = (s[1] * H + t * 0.02 * d * s[2]) % H;
    const x = (s[0] * W + Math.sin(t / 1200 + s[1] * 9) * 6 * d) % W;
    c.fillStyle = `rgba(232,238,240,${0.3 + s[2] * 0.35})`;
    c.beginPath();
    c.arc(x, y, s[2] * 1.3 * d, 0, 6.283);
    c.fill();
  });
};
