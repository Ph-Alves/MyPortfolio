import { SKINS, THEMES, isSkin, type Skin } from "../data/themes";
import { byId, centerOf, el } from "../lib/dom";
import { onSkinChange, switchSkin } from "../theme/theme";
import { openDestination } from "./destinations";

/** A ilha flutuante: troca de tema e navegação. */

const ICONS = {
  inicio: '<path d="M3 10.5 12 4l9 6.5V20H3z"/><path d="M9 20v-6h6v6"/>',
  mapa: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  contato: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
};

const NAV: { id: keyof typeof ICONS; title: string; sub: string }[] = [
  { id: "inicio", title: "Início", sub: "Apresentação" },
  { id: "mapa", title: "Mapa", sub: "Projetos e mais" },
  { id: "contato", title: "Contato", sub: "E-mail e redes" },
];

const dock = byId("dock");
const toggle = byId("dock-btn");
const popover = byId("dock-pop");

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
  button.append(swatch, caption(THEMES[skin].name, THEMES[skin].game));
  return button;
}

function navOption({ id, title, sub }: (typeof NAV)[number], index: number): HTMLElement {
  let option: HTMLElement;
  if (id === "contato") {
    const button = el("button", "opt");
    button.type = "button";
    button.addEventListener("click", () => openDestination("contact"));
    option = button;
  } else {
    const link = el("a", "opt");
    link.href = `#${id}`;
    option = link;
  }
  option.style.setProperty("--i", String(SKINS.length + index));
  option.innerHTML = `<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">${ICONS[id]}</svg></span>`;
  option.append(caption(title, sub));
  option.addEventListener("click", () => setOpen(false));
  return option;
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

export function initDock(): void {
  const skins = byId("skin-opts");
  skins.append(...SKINS.map(skinOption));
  byId("nav-opts").append(...NAV.map(navOption));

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

  onSkinChange((skin) => {
    paintSwatch(byId("dock-sw"), skin);
    byId("dock-name").textContent = THEMES[skin].name;
    for (const option of skins.querySelectorAll<HTMLElement>("[data-set-skin]")) {
      option.setAttribute("aria-pressed", String(option.dataset.setSkin === skin));
    }
  });
}
