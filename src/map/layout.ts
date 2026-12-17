import type { Location } from "../data/locations";
import type { Point } from "../scenes/frame";

/** Posiciona os rótulos do mapa sem que um cubra o outro. */

export interface MapNode {
  location: Location;
  button: HTMLButtonElement;
  point: Point;
}

export interface Viewport {
  width: number;
  height: number;
  /** Faixas reservadas para os controles flutuantes. */
  top: number;
  bottom: number;
}

interface Label {
  node: MapNode;
  x: number;
  y: number;
  w: number;
  h: number;
  flip: boolean;
}

const EDGE = 24;
const GAP = 10;
const MAX_PASSES = 80;
/** Abaixo desta proporção (largura/altura) o mapa usa as posições de tela alta. */
const TALL_RATIO = 0.9;

export function basePoint(location: Location, { width, height, top, bottom }: Viewport): Point {
  const [x, y] = width / height < TALL_RATIO ? location.t : location.w;
  return [EDGE + (x / 100) * (width - 2 * EDGE), top + (y / 100) * (height - top - bottom)];
}

function bounds({ x, y, w, h, flip }: Label): [x0: number, y0: number, x1: number, y1: number] {
  const left = flip ? x + 8 - w : x - 8;
  return [left - (flip ? 0 : 18), y - h / 2 - 6, left + w + (flip ? 18 : 0), y + h / 2 + 6];
}

/** Afasta dois rótulos que se sobrepõem, pelo eixo mais curto. */
function separate(a: Label, b: Label): boolean {
  const A = bounds(a);
  const B = bounds(b);
  const overlapX = Math.min(A[2], B[2]) - Math.max(A[0], B[0]) + GAP;
  const overlapY = Math.min(A[3], B[3]) - Math.max(A[1], B[1]) + GAP;
  if (overlapX <= 0 || overlapY <= 0) return false;
  if (overlapY < overlapX * 1.4) {
    const [upper, lower] = a.y <= b.y ? [a, b] : [b, a];
    upper.y -= overlapY / 2 + 0.5;
    lower.y += overlapY / 2 + 0.5;
  } else {
    const [left, right] = a.x <= b.x ? [a, b] : [b, a];
    left.x -= overlapX / 2 + 0.5;
    right.x += overlapX / 2 + 0.5;
  }
  return true;
}

export function spreadLabels(nodes: MapNode[], viewport: Viewport): void {
  const { width, height, top, bottom } = viewport;
  const labels = nodes.map((node): Label => {
    const [x, y] = basePoint(node.location, viewport);
    const w = node.button.offsetWidth;
    const flip = x - 8 + w > width - 16;
    node.button.classList.toggle("flip", flip);
    return { node, x, y, w, h: node.button.offsetHeight, flip };
  });

  for (let pass = 0; pass < MAX_PASSES; pass++) {
    let moved = false;
    for (let i = 0; i < labels.length; i++) {
      for (let j = i + 1; j < labels.length; j++) {
        if (separate(labels[i], labels[j])) moved = true;
      }
    }
    for (const label of labels) {
      label.y = Math.max(top + label.h / 2 - 22, Math.min(height - bottom, label.y));
      label.x = Math.max(EDGE, Math.min(width - EDGE, label.x));
    }
    if (!moved) break;
  }
  for (const { node, x, y } of labels) node.point = [x, y];
}
