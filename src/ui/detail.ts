import { EASE, animate, byId, el, prefersReducedMotion } from "../lib/dom";
import type { Row } from "../i18n/dictionary";
import { t } from "../i18n/i18n";

/** A janela de detalhes: sabe se montar, abrir e fechar, mas não conhece o conteúdo do site. */

export interface Screenshot {
  src: string;
  alt: string;
}

export interface DetailLink {
  label: string;
  /** Endereço para abrir, ou ação para executar no clique. */
  target: string | ((button: HTMLButtonElement) => void);
}

export interface ListItem {
  title: string;
  text: string;
  target: string | ((button: HTMLButtonElement) => void);
}

export interface DetailContent {
  status: string;
  title: string;
  sub?: string;
  about?: string;
  highlights?: string[];
  /** Título do bloco de destaques. Sem ele, vale "Destaques". */
  highlightsTitle?: string;
  photo?: Screenshot;
  soft?: { title: string; items: string[] };
  product?: { title: string; items: string[] };
  role?: string;
  stack?: string[];
  shots?: Screenshot[];
  links?: DetailLink[];
  groups?: { title?: string; items: ListItem[] }[];
  sheets?: { title: string; rows: Row[] }[];
}

const CLOSE_MS = 230;
const GALLERY_GAP = 16;

const dialog = byId<HTMLDialogElement>("detail");
const scroller = dialog.querySelector<HTMLElement>(".d-in")!;
const gallery = byId("gallery");
const galleryArrows = byId("gal-head");
const side = byId("b-side");
const wide = byId("b-wide");
const linksBlock = byId("b-links");
const linksBox = byId("d-links");
let beforeOpen = (): void => {};

export function onBeforeDetailOpen(listener: () => void): void {
  beforeOpen = listener;
}

export function isDetailOpen(): boolean {
  return dialog.open;
}

function setText(blockId: string, textId: string, text: string | undefined): void {
  byId(blockId).hidden = !text;
  byId(textId).textContent = text ?? "";
}

function setList(blockId: string, listId: string, items: string[] | undefined): void {
  byId(blockId).hidden = !items;
  byId(listId).replaceChildren(...(items ?? []).map((item) => el("li", null, item)));
}

/** Link quando o destino é um endereço, botão quando é uma ação. */
function action(target: DetailLink["target"], className: string, text?: string): HTMLElement {
  if (typeof target === "string") {
    const link = el("a", className, text);
    link.href = target;
    if (target.startsWith("http")) {
      link.target = "_blank";
      link.rel = "noopener";
    }
    return link;
  }
  const button = el("button", className, text);
  button.type = "button";
  button.addEventListener("click", () => target(button));
  return button;
}

/** As setas só aparecem quando há telas fora da área visível. */
function updateGalleryArrows(): void {
  galleryArrows.hidden = gallery.scrollWidth <= gallery.clientWidth + 1;
}

/** Nomes sem espaço, como os de repositório, ganham pontos de quebra em "_" e nas maiúsculas. */
function cardTitle(title: string): HTMLElement {
  const node = el("b");
  const parts = title.includes(" ") ? [title] : title.split(/(?<=_)|(?<=[a-z])(?=[A-Z])/);
  parts.forEach((part, i) => node.append(...(i ? [el("wbr"), part] : [part])));
  return node;
}

function renderGallery(shots: Screenshot[] | undefined): void {
  byId("d-galwrap").hidden = !shots;
  gallery.replaceChildren(
    ...(shots ?? []).map((shot, i) => {
      const item = el("li", "shot");
      const image = el("img");
      item.style.setProperty("--i", String(i));
      image.src = shot.src;
      image.alt = shot.alt;
      image.addEventListener("load", updateGalleryArrows);
      item.append(image);
      return item;
    }),
  );
}

function renderWide({ groups = [], sheets = [] }: DetailContent): void {
  wide.replaceChildren();
  let index = 0;
  for (const { title, items } of groups) {
    const group = el("div", "grp");
    const list = el("ul", "lst");
    if (title) group.append(el("h3", "lab", title));
    for (const item of items) {
      const entry = el("li");
      const card = action(item.target, "press");
      entry.style.setProperty("--i", String(index++));
      card.append(cardTitle(item.title), el("span", null, item.text));
      entry.append(card);
      list.append(entry);
    }
    group.append(list);
    wide.append(group);
  }
  for (const { title, rows } of sheets) {
    const group = el("div", "grp");
    const list = el("dl", "sheet");
    for (const [label, value] of rows) list.append(el("dt", "lab", label), el("dd", null, value));
    group.append(el("h3", "lab", title), list);
    wide.append(group);
  }
}

function setChips(blockId: string, titleId: string, listId: string, chips: DetailContent["soft"]): void {
  byId(titleId).textContent = chips?.title ?? "";
  setList(blockId, listId, chips?.items);
}

function setPhoto(photo: Screenshot | undefined): void {
  const image = byId<HTMLImageElement>("d-photo");
  image.hidden = !photo;
  image.src = photo?.src ?? "";
  image.alt = photo?.alt ?? "";
}

export function openDetail(content: DetailContent): void {
  const { about, highlights, role, stack, links, groups, soft, product } = content;
  byId("d-status").textContent = content.status;
  byId("d-title").textContent = content.title;
  byId("d-sub").textContent = content.sub ?? "";

  setText("b-main", "d-about", about);
  setList("b-high", "d-high", highlights);
  byId("h-high").textContent = content.highlightsTitle ?? t().ui.highlights;
  setPhoto(content.photo);
  setChips("b-soft", "h-soft", "d-soft", soft);
  setChips("b-prod", "h-prod", "d-prod", product);
  setText("b-role", "d-role", role);
  setList("b-stack", "d-stack", stack);
  renderGallery(content.shots);
  renderWide(content);

  // Com cartões, os links vão para baixo deles. O bloco sempre volta para a lateral nos outros casos.
  linksBlock.hidden = !links;
  linksBox.replaceChildren(...(links ?? []).map((l) => action(l.target, "btn press", l.label)));
  (groups ? wide : side).append(linksBlock);
  side.hidden = !role && !stack && !soft && !product && (!links || Boolean(groups));

  show();
}

function show(): void {
  beforeOpen();
  if (dialog.open) {
    animate(
      scroller,
      [
        { opacity: 0, transform: "translateX(24px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 320, easing: EASE },
    );
  } else {
    dialog.showModal();
  }
  byId("d-close").focus();
  scroller.scrollTop = 0;
  gallery.scrollTo(0, 0);
}

/** Fecha com animação e chama `then` quando a janela já saiu da tela. */
export function closeDetail(then?: () => void): void {
  if (!dialog.open || dialog.classList.contains("closing")) return;
  if (prefersReducedMotion()) {
    dialog.close();
    then?.();
    return;
  }
  dialog.classList.add("closing");
  setTimeout(() => {
    dialog.classList.remove("closing");
    dialog.close();
    then?.();
  }, CLOSE_MS);
}

function stepGallery(direction: 1 | -1): void {
  const shot = gallery.querySelector<HTMLElement>(".shot");
  if (!shot) return;
  gallery.scrollBy({
    left: direction * (shot.offsetWidth + GALLERY_GAP),
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}

export function initDetail(): void {
  new ResizeObserver(updateGalleryArrows).observe(gallery);
  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeDetail();
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeDetail();
  });
  byId("d-close").addEventListener("click", () => closeDetail());
  byId("g-prev").addEventListener("click", () => stepGallery(-1));
  byId("g-next").addEventListener("click", () => stepGallery(1));
  gallery.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    stepGallery(e.key === "ArrowRight" ? 1 : -1);
  });
}
