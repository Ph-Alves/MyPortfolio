import { seededRandom } from "../lib/random";

/** Textura de papel washi usada no tema Tinta. */
export const washi: HTMLCanvasElement = (function () {
  const o = document.createElement("canvas");
  o.width = o.height = 220;
  const g = o.getContext("2d")!;
  const r = seededRandom(3);
  g.fillStyle = "#efe6d2";
  g.fillRect(0, 0, 220, 220);
  for (let i = 0; i < 260; i++) {
    g.strokeStyle = `rgba(120,100,70,${0.03 + r() * 0.05})`;
    g.lineWidth = 0.6;
    g.beginPath();
    const x = r() * 220;
    const y = r() * 220;
    const a = r() * 6.28;
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * (6 + r() * 14), y + Math.sin(a) * (6 + r() * 14));
    g.stroke();
  }
  return o;
})();
