import { isSkin, type Skin } from "../data/themes";
import { EASE, canTransition } from "../lib/dom";
import { CURSORS } from "./cursors";

const STORAGE_KEY = "ph-skin-v4";
const DEFAULT_SKIN: Skin = "tatico";
const root = document.documentElement;
const listeners: ((skin: Skin) => void)[] = [];
let current: Skin = DEFAULT_SKIN;

export function currentSkin(): Skin {
  return current;
}

export function onSkinChange(listener: (skin: Skin) => void): void {
  listeners.push(listener);
}

function apply(skin: Skin): void {
  current = skin;
  root.dataset.skin = skin;
  root.style.setProperty("--cur", CURSORS[skin][0]);
  root.style.setProperty("--cur-pt", CURSORS[skin][1]);
  listeners.forEach((listener) => listener(skin));
}

/** Aplica o tema salvo. Chamar depois que todos os módulos registraram seus listeners. */
export function initTheme(): void {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Armazenamento bloqueado: segue com o tema padrão.
  }
  apply(isSkin(saved) ? saved : DEFAULT_SKIN);
}

/** Troca o tema com uma revelação circular que nasce no ponto (x, y). */
export function switchSkin(skin: Skin, x: number, y: number): void {
  if (skin === current) return;
  try {
    localStorage.setItem(STORAGE_KEY, skin);
  } catch {
    // Sem armazenamento, o tema vale só para esta visita.
  }
  if (!canTransition()) {
    apply(skin);
    return;
  }
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(() => apply(skin));
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: EASE, pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {
      // A transição foi pulada pelo navegador; o tema já foi aplicado.
    });
}
