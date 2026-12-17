import { POSTS } from "../data/content";
import { PROJECTS, shotUrl, type ProjectId } from "../data/projects";
import { THEMES, isSkin, type Skin } from "../data/themes";
import { onLangChange, t } from "../i18n/i18n";
import { byId, centerOf, el, prefersReducedMotion } from "../lib/dom";
import type { MiniScene } from "../scenes/frame";
import { miniInk } from "../scenes/mini/ink";
import { miniPixel } from "../scenes/mini/pixel";
import { miniRunes } from "../scenes/mini/runes";
import { miniTactical } from "../scenes/mini/tactical";
import { switchSkin } from "../theme/theme";
import { onBeforeDetailOpen } from "./detail";
import { openDestination } from "./destinations";

/** As prévias que seguem o mouse nas palavras destacadas da apresentação. */

interface Hot {
  title: string;
  text: string;
  render: (media: HTMLElement) => void;
  click: (word: HTMLElement) => void;
}

const WIDTH = 300;
const MEDIA_HEIGHT = 240;
const MARGIN = 16;
const OFFSET = 20;
/** Instante desenhado quando a pessoa pediu menos movimento. */
const STILL_TIME = 2400;

const MINI: Record<Skin, MiniScene> = {
  tatico: miniTactical,
  pixel: miniPixel,
  tinta: miniInk,
  runas: miniRunes,
};

const peek = byId("peek");
const media = byId("peek-media");
const canHover = matchMedia("(hover: hover)").matches;
let animationId = 0;

function renderPosts(target: HTMLElement): void {
  const list = el("ul", "m-list");
  list.append(...POSTS.slice(0, 5).map(({ title }) => el("li", null, title)));
  target.append(list);
}

function renderTheme(skin: Skin, target: HTMLElement): void {
  const canvas = el("canvas");
  const ctx = canvas.getContext("2d")!;
  const dpr = devicePixelRatio || 1;
  if (skin === "pixel") {
    canvas.width = 120;
    canvas.height = 96;
    canvas.className = "px";
  } else {
    canvas.width = WIDTH * dpr;
    canvas.height = MEDIA_HEIGHT * dpr;
  }
  target.classList.add("cv");
  target.append(canvas, el("span", "mtag", `${t().ui.theme} ${t().themes[skin].name}`));

  const draw = (time: number): void => MINI[skin](ctx, canvas.width, canvas.height, dpr, time);
  if (prefersReducedMotion()) {
    draw(STILL_TIME);
    return;
  }
  const tick = (time: number): void => {
    draw(time);
    animationId = requestAnimationFrame(tick);
  };
  tick(performance.now());
}

function isProject(id: string): id is ProjectId {
  return id in PROJECTS;
}

/** Palavras destacadas da apresentação: um tema, um projeto ou o Medium. */
function hotFor(id: string): Hot {
  const { ui, themes, projects } = t();
  if (isSkin(id)) {
    return {
      title: THEMES[id].game,
      text: ui.peekTheme.replace("{n}", themes[id].name),
      render: (target) => renderTheme(id, target),
      click: (word) => switchSkin(id, ...centerOf(word)),
    };
  }
  if (isProject(id)) {
    return {
      title: PROJECTS[id].title,
      text: ui.peekProject.replace("{sub}", projects[id].sub),
      render: (target) => {
        const image = el("img");
        image.src = shotUrl(id, 0);
        image.alt = "";
        target.append(image);
      },
      click: () => openDestination(`item:${id}`),
    };
  }
  return { title: "Medium", text: ui.peekPosts, render: renderPosts, click: () => openDestination("posts") };
}

function move(x: number, y: number): void {
  const height = peek.offsetHeight || 270;
  const left = Math.max(MARGIN, Math.min(x + OFFSET, innerWidth - WIDTH - MARGIN));
  const below = y + OFFSET + height <= innerHeight;
  peek.style.left = `${left}px`;
  peek.style.top = `${Math.max(MARGIN, below ? y + OFFSET : y - height - MARGIN)}px`;
}

function show(hot: Hot, x: number, y: number): void {
  cancelAnimationFrame(animationId);
  media.replaceChildren();
  media.classList.remove("cv");
  hot.render(media);
  byId("peek-t").textContent = hot.title;
  byId("peek-s").textContent = hot.text;
  move(x, y);
  peek.classList.add("on");
}

export function hidePeek(): void {
  cancelAnimationFrame(animationId);
  peek.classList.remove("on");
}

function hotWord(id: string, index: number): HTMLButtonElement {
  const hot = hotFor(id);
  const word = el("button", "hot", hot.title);
  word.type = "button";
  word.dataset.hot = id;
  word.style.setProperty("--i", String(index));
  if (canHover) {
    word.addEventListener("pointerenter", (e) => show(hot, e.clientX, e.clientY));
    word.addEventListener("pointermove", (e) => move(e.clientX, e.clientY));
    word.addEventListener("pointerleave", hidePeek);
  }
  word.addEventListener("click", () => {
    hidePeek();
    hot.click(word);
  });
  return word;
}

/** Monta a apresentação trocando cada `{id}` por uma palavra destacada. */
function renderBio(): void {
  hidePeek();
  const bio = byId("bio");
  const [start, ...rest] = t().ui.bio.split("{");
  bio.replaceChildren(start);
  rest.forEach((part, i) => {
    const [, id, punctuation, text] = /^(\w+)\}([.,]?)(.*)$/s.exec(part)!;
    // A pontuação fica presa à palavra para não cair sozinha na linha de baixo.
    const group = el("span", "nw");
    group.append(hotWord(id, i), punctuation);
    bio.append(group, text);
  });
}

export function initPeek(): void {
  onLangChange(renderBio);
  addEventListener("scroll", hidePeek, { passive: true });
  onBeforeDetailOpen(hidePeek);
}
