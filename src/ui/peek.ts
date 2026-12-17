import { POSTS } from "../data/content";
import type { Destination } from "../data/locations";
import { PROJECTS } from "../data/projects";
import { SKINS, THEMES, type Skin } from "../data/themes";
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

const SAMPLE = `<pre class="m-code"><i>struct</i> ReceitaRow: View {
  <i>let</i> prato: Prato
  <i>var</i> body: some View {
    Label(prato.nome,
      systemImage: "fork.knife")
  }
}</pre>`;

const peek = byId("peek");
const media = byId("peek-media");
let animationId = 0;

function renderPosts(target: HTMLElement): void {
  const list = el("ul", "m-list");
  list.append(...POSTS.slice(0, 5).map(([title]) => el("li", null, title)));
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
  target.append(canvas, el("span", "mtag", `Tema ${THEMES[skin].name}`));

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

function projectHot(id: string): Hot {
  const project = PROJECTS[id];
  return {
    title: project.title,
    text: `${project.sub}. Clique pra ver telas e detalhes.`,
    render: (target) => {
      const image = el("img");
      image.src = project.shots?.[0].src ?? "";
      image.alt = "";
      target.append(image);
    },
    click: () => openDestination(`item:${id}`),
  };
}

function pageHot(title: string, text: string, render: Hot["render"], destination: Destination): Hot {
  return { title, text, render, click: () => openDestination(destination) };
}

function themeHot(skin: Skin): Hot {
  return {
    title: THEMES[skin].game,
    text: `Clique pra trocar pro tema ${THEMES[skin].name}.`,
    render: (target) => renderTheme(skin, target),
    click: (word) => switchSkin(skin, ...centerOf(word)),
  };
}

const HOTS: Record<string, Hot> = {
  swiftui: {
    title: "SwiftUI",
    text: "Minha stack principal. Clique pra abrir o mapa.",
    render: (target) => {
      target.innerHTML = SAMPLE;
    },
    click: () => {
      location.hash = "mapa";
    },
  },
  medium: pageHot("Medium", "Seis artigos. Clique pra ver todos.", renderPosts, "posts"),
  ...Object.fromEntries(Object.keys(PROJECTS).map((id) => [id, projectHot(id)])),
  ...Object.fromEntries(SKINS.map((skin) => [skin, themeHot(skin)])),
};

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

export function initPeek(): void {
  const canHover = matchMedia("(hover: hover)").matches;
  document.querySelectorAll<HTMLElement>("[data-hot]").forEach((word, i) => {
    const hot = HOTS[word.dataset.hot ?? ""];
    word.style.setProperty("--i", String(i));
    if (canHover) {
      word.addEventListener("pointerenter", (e) => show(hot, e.clientX, e.clientY));
      word.addEventListener("pointermove", (e) => move(e.clientX, e.clientY));
      word.addEventListener("pointerleave", hidePeek);
    }
    word.addEventListener("click", () => {
      hidePeek();
      hot.click(word);
    });
  });
  addEventListener("scroll", hidePeek, { passive: true });
  onBeforeDetailOpen(hidePeek);
}
