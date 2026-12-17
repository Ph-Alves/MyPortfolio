const reduceQuery = matchMedia("(prefers-reduced-motion: reduce)");

export const EASE = "cubic-bezier(.2,.8,.2,1)";
export const SPRING = "cubic-bezier(.34,1.56,.64,1)";

export function byId<T extends HTMLElement = HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Elemento #${id} não existe no index.html`);
  return node as T;
}

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string | null,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function prefersReducedMotion(): boolean {
  return reduceQuery.matches;
}

export function onReducedMotionChange(listener: () => void): void {
  reduceQuery.addEventListener("change", listener);
}

export function animate(node: Element, frames: Keyframe[], options: KeyframeAnimationOptions): void {
  if (!prefersReducedMotion()) node.animate(frames, options);
}

/** View Transitions são opcionais: sem suporte, ou com menos movimento, a troca é direta. */
export function canTransition(): boolean {
  return "startViewTransition" in document && !prefersReducedMotion();
}

export function centerOf(node: Element): [x: number, y: number] {
  const r = node.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
}
