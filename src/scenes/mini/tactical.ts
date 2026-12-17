import type { MiniScene } from "../frame";

/* Contornos 3D do iPhone: frente, costas, tela, ilha e câmera. */
const PH: Record<"f" | "b" | "s" | "i" | "c", number[][]> = { f: [], b: [], s: [], i: [], c: [] };
(function () {
  function rr(w: number, h: number, r: number, z: number, n: number) {
    const p: number[][] = [];
    const cs = [
      [w - r, h - r, 0],
      [-w + r, h - r, 1],
      [-w + r, -h + r, 2],
      [w - r, -h + r, 3],
    ];
    cs.forEach((q) => {
      for (let i = 0; i <= n; i++) {
        const a = ((q[2] * 90 + (i * 90) / n) * Math.PI) / 180;
        p.push([q[0] + r * Math.cos(a), q[1] + r * Math.sin(a), z]);
      }
    });
    p.push(p[0]);
    return p;
  }
  const W2 = 0.36;
  const H2 = 0.74;
  const D = 0.045;
  PH.f = rr(W2, H2, 0.09, D, 6);
  PH.b = rr(W2, H2, 0.09, -D, 6);
  PH.s = rr(W2 - 0.03, H2 - 0.03, 0.065, D + 0.002, 6);
  PH.i = rr(0.07, 0.018, 0.018, D + 0.003, 4).map((p) => {
    return [p[0], p[1] + H2 - 0.08, p[2]];
  });
  PH.c = rr(0.11, 0.11, 0.035, -D - 0.002, 4).map((p) => {
    return [p[0] - W2 + 0.16, p[1] + H2 - 0.17, p[2]];
  });
})();
function r3(p: number[], ay: number, ax: number) {
  const x = p[0];
  const y = p[1];
  const z = p[2];
  const c = Math.cos(ay);
  const s = Math.sin(ay);
  const x1 = x * c + z * s;
  const z1 = -x * s + z * c;
  const c2 = Math.cos(ax);
  const s2 = Math.sin(ax);
  return [x1, y * c2 - z1 * s2, y * s2 + z1 * c2];
}
export const miniTactical: MiniScene = (c, W, H, d, t) => {
  c.fillStyle = "#0a0c0f";
  c.fillRect(0, 0, W, H);
  c.strokeStyle = "rgba(255,255,255,.05)";
  c.lineWidth = d;
  for (let x = 0; x < W; x += 20 * d) {
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, H);
    c.stroke();
  }
  for (let y = 0; y < H; y += 20 * d) {
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(W, y);
    c.stroke();
  }
  const ay = t * 0.0008 + 0.5;
  const ax = -0.18;
  const k = Math.min(W, H) * 0.44;
  function P(p: number[]) {
    const q = r3(p, ay, ax);
    const s = 2.4 / (q[2] + 3);
    return [W / 2 + q[0] * s * k, H * 0.5 - q[1] * s * k];
  }
  function L(pts: number[][], a: number, lw: number) {
    c.globalAlpha = a;
    c.lineWidth = lw * d;
    c.beginPath();
    pts.forEach((p, i) => {
      const q = P(p);
      i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]);
    });
    c.stroke();
  }
  const nz = r3([0, 0, 1], ay, ax)[2];
  const fa = nz < 0 ? 0.95 : 0.28;
  const ba = nz < 0 ? 0.28 : 0.95;
  c.strokeStyle = "#ff6a00";
  c.lineJoin = "round";
  c.globalAlpha = 0.3;
  c.lineWidth = d;
  c.beginPath();
  c.ellipse(W / 2, H * 0.86, W * 0.2, H * 0.035, 0, 0, 6.283);
  c.stroke();
  L(PH.b, ba, 1.3);
  L(PH.c, ba, 1.1);
  for (let i = 0; i < PH.f.length; i += 7) L([PH.f[i], PH.b[i]], 0.4, 1);
  L(PH.f, fa, 1.6);
  L(PH.s, fa * 0.8, 1);
  L(PH.i, fa, 1.2);
  const sy = ((t * 0.00025) % 1) * H;
  const g = c.createLinearGradient(0, sy - 30 * d, 0, sy);
  g.addColorStop(0, "rgba(255,106,0,0)");
  g.addColorStop(1, "rgba(255,106,0,.18)");
  c.globalAlpha = 1;
  c.fillStyle = g;
  c.fillRect(0, sy - 30 * d, W, 30 * d);
  c.fillStyle = "#ff6a00";
  c.fillRect(0, sy, W, d);
  c.strokeStyle = "#ff6a00";
  c.lineWidth = 2 * d;
  const m = 12 * d;
  const e = 18 * d;
  [
    [m, m, 1, 1],
    [W - m, m, -1, 1],
    [m, H - m, 1, -1],
    [W - m, H - m, -1, -1],
  ].forEach((q) => {
    c.beginPath();
    c.moveTo(q[0], q[1] + e * q[3]);
    c.lineTo(q[0], q[1]);
    c.lineTo(q[0] + e * q[2], q[1]);
    c.stroke();
  });
  c.fillStyle = "rgba(255,106,0,.9)";
  c.font = `500 ${9 * d}px 'IBM Plex Mono',monospace`;
  c.fillText(`SCAN // ROT ${String(Math.round((ay * 57.3) % 360)).padStart(3, "0")}°`, m + 6 * d, m + 16 * d);
};
