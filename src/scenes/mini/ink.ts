import type { MiniScene } from "../frame";
import { washi } from "../paper";

export const miniInk: MiniScene = (c, W, H, d, t) => {
  c.fillStyle = c.createPattern(washi, "repeat")!;
  c.fillRect(0, 0, W, H);
  c.fillStyle = "rgba(184,50,42,.88)";
  c.beginPath();
  c.arc(W * 0.76, H * 0.28, H * 0.13, 0, 6.283);
  c.fill();
  for (let i = 0; i < 3; i++) {
    const base = H * (0.5 + i * 0.12);
    const amp = H * (0.13 - i * 0.025);
    const g = c.createLinearGradient(0, base - amp, 0, base + H * 0.2);
    g.addColorStop(0, `rgba(28,26,23,${0.14 + i * 0.1})`);
    g.addColorStop(1, "rgba(28,26,23,0)");
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(0, H);
    for (let x = 0; x <= W; x += 6 * d) {
      const u = (x / W) * 6.283;
      c.lineTo(
        x,
        base -
          amp * (0.6 * Math.sin(u * (1.1 + i * 0.6) + i * 2 + t / 9000) + 0.4 * Math.sin(u * (2.7 + i) + i)),
      );
    }
    c.lineTo(W, H);
    c.fill();
  }
  const pr = Math.min(1, (t % 4200) / 2200);
  const n = Math.floor(36 * pr);
  c.strokeStyle = "rgba(28,26,23,.85)";
  c.lineCap = "round";
  for (let k = 0; k < n; k++) {
    const a = -1.2 + (k / 36) * Math.PI * 1.8;
    c.lineWidth = (1.5 + 5 * Math.sin((k / 36) * Math.PI)) * d;
    c.beginPath();
    c.arc(W * 0.36, H * 0.42, H * 0.2, a, a + (Math.PI * 1.8) / 36 + 0.02);
    c.stroke();
  }
  for (let s2 = 0; s2 < 22; s2++) {
    const gx = (s2 / 22) * W + ((s2 * 37) % 11) * d;
    const gh = (26 + ((s2 * 53) % 40)) * d;
    const sw = Math.sin(t / 800 + s2) * 6 * d;
    c.strokeStyle = "rgba(150,130,90,.6)";
    c.lineWidth = 1.3 * d;
    c.beginPath();
    c.moveTo(gx, H);
    c.quadraticCurveTo(gx + sw * 0.3, H - gh * 0.5, gx + sw, H - gh);
    c.stroke();
    c.fillStyle = "rgba(214,198,160,.9)";
    c.beginPath();
    c.ellipse(gx + sw, H - gh, 2 * d, 6 * d, sw / 40, 0, 6.283);
    c.fill();
  }
  for (let l = 0; l < 7; l++) {
    const ly = ((t * 0.035 * d * (1 + (l % 3) * 0.3) + l * 37 * d) % (H + 20 * d)) - 10 * d;
    const lx = (l * 61 * d + Math.sin(t / 700 + l) * 14 * d + ly * 0.35) % W;
    c.save();
    c.translate(lx, ly);
    c.rotate(t / 500 + l);
    c.fillStyle = "rgba(184,50,42,.85)";
    c.beginPath();
    c.ellipse(0, 0, 4.5 * d, 2.2 * d, 0, 0, 6.283);
    c.fill();
    c.restore();
  }
};
