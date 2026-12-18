import { SKINS, THEMES, isSkin, type Skin } from "../data/themes";
import { onLangChange, t } from "../i18n/i18n";
import { byId, centerOf, el } from "../lib/dom";
import { currentSkin, onSkinChange, switchSkin } from "../theme/theme";

/** A ilha flutuante: idioma e troca de tema. A navegação fica em `topnav.ts`. */

const dock = byId("dock");
const toggle = byId("dock-btn");
const popover = byId("dock-pop");
const skins = byId("skin-opts");

export function isDockOpen(): boolean {
  return !popover.hidden;
}

function paintSwatch(node: HTMLElement, skin: Skin): void {
  const [a, b] = THEMES[skin].colors;
  node.style.setProperty("--a", a);
  node.style.setProperty("--b", b);
}

function caption(title: string, sub: string): HTMLElement {
  const text = el("span");
  text.append(el("b", null, title), el("small", null, sub));
  return text;
}

function skinOption(skin: Skin, index: number): HTMLElement {
  const button = el("button", "opt");
  const swatch = el("span", "sw");
  button.type = "button";
  button.dataset.setSkin = skin;
  button.style.setProperty("--i", String(index));
  paintSwatch(swatch, skin);
  button.append(swatch, caption(t().themes[skin].name, THEMES[skin].game));
  return button;
}

function setOpen(open: boolean): void {
  popover.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  if (!open) return;
  popover.classList.remove("open");
  void popover.offsetWidth; // Reinicia a animação de entrada.
  popover.classList.add("open");
  popover.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus();
}

function showSkin(skin: Skin): void {
  paintSwatch(byId("dock-sw"), skin);
  byId("dock-name").textContent = t().themes[skin].name;
  for (const option of skins.querySelectorAll<HTMLElement>("[data-set-skin]")) {
    option.setAttribute("aria-pressed", String(option.dataset.setSkin === skin));
  }
}

function render(): void {
  skins.replaceChildren(...SKINS.map(skinOption));
  showSkin(currentSkin());
}

export function initDock(): void {
  toggle.addEventListener("click", () => setOpen(!isDockOpen()));
  skins.addEventListener("click", (e) => {
    const skin = (e.target as Element).closest<HTMLElement>("[data-set-skin]")?.dataset.setSkin;
    if (!isSkin(skin)) return;
    switchSkin(skin, ...centerOf(toggle));
    setOpen(false);
  });
  document.addEventListener("click", (e) => {
    if (isDockOpen() && !dock.contains(e.target as Node)) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !isDockOpen()) return;
    setOpen(false);
    toggle.focus();
  });

  onSkinChange(showSkin);
  onLangChange(render);
}
