import { seededRandom } from "../../lib/random";
import type { SceneFrame } from "../frame";

const BL: number[][] = [];
(function () {
  const r = seededRandom(7);
  for (let i = 0; i < 46; i++) BL.push([r(), r(), 0.03 + r() * 0.07, 0.03 + r() * 0.06]);
})();
function rrect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
export function drawTactical(f: SceneFrame): void {
  const { ctx: c, width: W, height: H, dpr: d, time: t, points: P, selected: sel, still, words } = f;
  c.fillStyle = "#0a0c0f";
  c.fillRect(0, 0, W, H);
  c.lineWidth = d;
  c.strokeStyle = "rgba(255,255,255,.045)";
  for (let x = 0; x < W; x += 40 * d) {
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, H);
    c.stroke();
  }
  for (let y = 0; y < H; y += 40 * d) {
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(W, y);
    c.stroke();
  }
  c.strokeStyle = "rgba(255,255,255,.07)";
  c.fillStyle = "rgba(255,255,255,.018)";
  BL.forEach((b) => {
    rrect(c, b[0] * W, b[1] * H, b[2] * W, b[3] * H, 6 * d);
    c.fill();
    c.stroke();
  });
  c.strokeStyle = "rgba(255,106,0,.06)";
  c.lineWidth = 34 * d;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(0, H * 0.6);
  c.bezierCurveTo(W * 0.3, H * 0.45, W * 0.6, H * 0.75, W, H * 0.55);
  c.stroke();
  c.strokeStyle = "rgba(255,106,0,.25)";
  c.lineWidth = d;
  c.stroke();
  c.fillStyle = "rgba(152,163,174,.55)";
  c.font = `${10 * d}px 'IBM Plex Mono',monospace`;
  (
    [
      [words.sector, 0.97, 0.8, "right"],
      [words.river, 0.02, 0.57, "left"],
    ] as [string, number, number, CanvasTextAlign][]
  ).forEach((s) => {
    c.textAlign = s[3];
    c.fillText(s[0], s[1] * W, s[2] * H);
  });
  const b = P[0];
  const L = P[sel];
  if (sel) {
    c.strokeStyle = "#ff6a00";
    c.setLineDash([6 * d, 6 * d]);
    c.lineDashOffset = -t / 40;
    c.lineWidth = 1.5 * d;
    c.beginPath();
    c.moveTo(b[0] * d, b[1] * d);
    c.lineTo(L[0] * d, L[1] * d);
    c.stroke();
    c.setLineDash([]);
  }
  P.forEach((p, i) => {
    const k = still ? 0 : (t / 60 + i * 7) % 18;
    c.strokeStyle = `rgba(255,106,0,${0.55 - k / 36})`;
    c.lineWidth = d;
    c.beginPath();
    c.arc(p[0] * d, p[1] * d, (12 + k) * d, 0, Math.PI * 2);
    c.stroke();
  });
  c.fillStyle = "#ff6a00";
  c.font = `600 ${10 * d}px 'IBM Plex Mono',monospace`;
  c.textAlign = "center";
  c.fillText(words.here, b[0] * d, (b[1] - 34) * d);
  c.textAlign = "start";
  const a = t / 900;
  c.strokeStyle = "#ff6a00";
  c.lineWidth = 2 * d;
  c.lineCap = "round";
  for (let q = 0; q < 4; q++) {
    c.beginPath();
    c.arc(L[0] * d, L[1] * d, 26 * d, a + (q * Math.PI) / 2, a + (q * Math.PI) / 2 + 0.7);
    c.stroke();
  }
}
