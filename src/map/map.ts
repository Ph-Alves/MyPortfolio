import { LOCATIONS, type Location } from "../data/locations";
import { PROJECTS } from "../data/projects";
import type { Skin } from "../data/themes";
import { onLangChange, t } from "../i18n/i18n";
import {
  EASE,
  animate,
  byId,
  canTransition,
  el,
  onReducedMotionChange,
  prefersReducedMotion,
} from "../lib/dom";
import { drawInk, resetInk } from "../scenes/map/ink";
import { drawRunes, resetRunes } from "../scenes/map/runes";
import { drawTactical } from "../scenes/map/tactical";
import { currentSkin, onSkinChange } from "../theme/theme";
import { isDetailOpen } from "../ui/detail";
import { openDestination } from "../ui/destinations";
import { isDockOpen } from "../ui/dock";
import { hidePeek } from "../ui/peek";
import { isTall, spreadLabels, type MapNode, type Viewport } from "./layout";
import {
  TILE,
  drawVillage,
  facing,
  isMoving,
  onVillage,
  setVillageTall,
  step,
  villageHouses,
  villageSize,
} from "./village";

type View = "inicio" | "mapa";
type Direction = [dx: number, dy: number];

const HOLD_MS = 170;
const MIN_FRAME_MS = 15;

const UP: Direction = [0, -1];
const DOWN: Direction = [0, 1];
const LEFT: Direction = [-1, 0];
const RIGHT: Direction = [1, 0];
const KEYS: Record<string, Direction> = {
  ArrowUp: UP,
  ArrowDown: DOWN,
  ArrowLeft: LEFT,
  ArrowRight: RIGHT,
  w: UP,
  s: DOWN,
  a: LEFT,
  d: RIGHT,
};
const PAD: Record<string, Direction> = { up: UP, down: DOWN, left: LEFT, right: RIGHT };

const stage = byId("stage");
const mapCanvas = byId<HTMLCanvasElement>("mapc");
const mapCtx = mapCanvas.getContext("2d")!;
const villageCanvas = byId<HTMLCanvasElement>("village");
const villageCtx = villageCanvas.getContext("2d")!;
const title = byId("m-t");
const summary = byId("m-s");
const enterButton = byId<HTMLButtonElement>("m-go");

const viewport: Viewport = { width: 0, height: 0, top: 84, bottom: 140 };
const village = { x: 0, y: 0, scale: 1 };
let dpr = 1;
let view: View = "inicio";
let selected = 0;
let lastMessage = "";

const nodes: MapNode[] = LOCATIONS.map((location, i) => {
  const button = el("button", "loc");
  button.type = "button";
  button.style.setProperty("--i", String(i));
  button.innerHTML = "<i></i><span><em></em><small></small></span>";
  return { location, button, point: [0, 0] };
});

/** Projetos usam o próprio título; os outros lugares mudam de nome conforme o tema. */
function placeName({ id }: Location, skin: Skin): string {
  const place = t().places[id];
  return "names" in place ? place.names[skin] : PROJECTS[id as keyof typeof PROJECTS].title;
}

const isPixel = (): boolean => currentSkin() === "pixel";

/* ---------- posição e tamanho ---------- */

function layout(): void {
  const skin = currentSkin();
  for (const { location, button } of nodes) {
    button.querySelector("em")!.textContent = placeName(location, skin);
    button.querySelector("small")!.textContent = t().places[location.id].sub;
    button.classList.remove("flip");
  }
  if (isPixel()) {
    const fontSize = Math.max(6, Math.min(9, village.scale * 2.1));
    stage.style.setProperty("--pxf", `${fontSize.toFixed(1)}px`);
    const tile = TILE * village.scale;
    villageHouses().forEach(([column, row], i) => {
      nodes[i].point = [village.x + (column + 1.5) * tile, village.y + row * tile];
    });
  } else if (viewport.width) {
    spreadLabels(nodes, viewport);
  }
  placeLabels();
}

function placeLabels(): void {
  nodes.forEach(({ button, point }, i) => {
    button.style.left = `${point[0]}px`;
    button.style.top = `${point[1]}px`;
    button.classList.toggle("sel", !isPixel() && i === selected);
  });
}

function resize(): void {
  const { width, height } = stage.getBoundingClientRect();
  const top = !isPixel() ? 96 : isTall({ ...viewport, width, height }) ? 108 : 84;
  const bottom = byId("hudb").offsetHeight + 40;
  Object.assign(viewport, { width, height, top, bottom });
  dpr = devicePixelRatio || 1;
  mapCanvas.width = Math.round(width * dpr);
  mapCanvas.height = Math.round(height * dpr);

  setVillageTall(isTall(viewport));
  const size = villageSize();
  villageCanvas.width = size.width;
  villageCanvas.height = size.height;
  const available = height - top - bottom + 20;
  const scale = Math.min((width - 32) / size.width, available / size.height);
  village.scale = scale;
  village.x = (width - size.width * scale) / 2;
  village.y = top - 12 + (available - size.height * scale) / 2;
  Object.assign(villageCanvas.style, {
    width: `${size.width * scale}px`,
    height: `${size.height * scale}px`,
    left: `${village.x}px`,
    top: `${village.y}px`,
  });

  resetInk(mapCanvas.width, mapCanvas.height, dpr);
  resetRunes(mapCanvas.width, mapCanvas.height);
  layout();
}

/* ---------- desenho ---------- */

function draw(time = performance.now()): void {
  const still = prefersReducedMotion();
  const skin = currentSkin();
  if (skin === "pixel") {
    drawVillage(villageCtx, time, still);
    return;
  }
  const scene = { tatico: drawTactical, tinta: drawInk, runas: drawRunes }[skin];
  scene({
    ctx: mapCtx,
    width: mapCanvas.width,
    height: mapCanvas.height,
    dpr,
    time,
    points: nodes.map((node) => node.point),
    selected,
    still,
    words: t().ui,
  });
}

function startLoop(): void {
  let last = 0;
  const loop = (time: number): void => {
    const animated = !prefersReducedMotion() || isMoving();
    if (view === "mapa" && animated && time - last > MIN_FRAME_MS) {
      draw(time);
      last = time;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ---------- mensagem e seleção ---------- */

function updateMessage(): void {
  const skin = currentSkin();
  const place = isPixel() ? facing() : LOCATIONS[selected];
  title.textContent = place ? `${isPixel() ? "▲ " : ""}${placeName(place, skin)}` : t().ui.village;
  summary.textContent = place ? t().places[place.id].summary : t().themes[skin].idle;
  enterButton.disabled = !place;

  const key = place?.id ?? "idle";
  if (key !== lastMessage) {
    lastMessage = key;
    [title, summary].forEach((node, i) =>
      animate(
        node,
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 280, delay: i * 40, easing: EASE, fill: "backwards" },
      ),
    );
  }
  placeLabels();
}

function select(index: number): void {
  selected = index;
  updateMessage();
  draw();
}

/** Seleciona o lugar mais próximo na direção da seta, penalizando o desvio lateral. */
function moveSelection([dx, dy]: Direction): void {
  const [x, y] = nodes[selected].point;
  let best = -1;
  let bestScore = Infinity;
  nodes.forEach(({ point }, i) => {
    const a = point[0] - x;
    const b = point[1] - y;
    if (i === selected || a * dx + b * dy <= 0) return;
    const score = Math.hypot(a, b) + Math.abs(a * dy - b * dx) * 2;
    if (score < bestScore) {
      bestScore = score;
      best = i;
    }
  });
  if (best >= 0) select(best);
}

function walk([dx, dy]: Direction): void {
  if (isPixel() && !isDetailOpen()) step(dx, dy);
}

function enter(): void {
  if (!isPixel()) openDestination(LOCATIONS[selected].go);
  else if (facing()) walk(UP);
}

/* ---------- navegação entre telas ---------- */

function replayLabels(): void {
  stage.classList.remove("in");
  void stage.offsetWidth; // Reinicia a animação de entrada.
  stage.classList.add("in");
}

function refresh(): void {
  resize();
  updateMessage();
  draw();
  replayLabels();
}

function showView(next: View): void {
  view = next;
  byId("inicio").hidden = next !== "inicio";
  byId("mapa").hidden = next !== "mapa";
  document.body.classList.toggle("on-map", next === "mapa");
  scrollTo(0, 0);
  hidePeek();
  if (next === "mapa") refresh();
}

function viewFromHash(): View {
  return location.hash === "#mapa" ? "mapa" : "inicio";
}

function navigate(): void {
  const next = viewFromHash();
  if (next === view) return;
  if (!canTransition()) {
    showView(next);
    return;
  }
  const root = document.documentElement;
  root.classList.add("vt-nav");
  void document
    .startViewTransition(() => showView(next))
    .finished.finally(() => root.classList.remove("vt-nav"));
}

/* ---------- eventos ---------- */

function bindLabels(): void {
  nodes.forEach(({ location, button }, i) => {
    button.addEventListener("click", () => {
      if (!isPixel()) selected = i;
      updateMessage();
      openDestination(location.go);
    });
    button.addEventListener("pointerenter", () => {
      if (!isPixel() && selected !== i) select(i);
    });
    button.addEventListener("focus", () => {
      if (!isPixel()) select(i);
    });
    stage.append(button);
  });
}

function bindKeyboard(): void {
  document.addEventListener("keydown", (e) => {
    if (view !== "mapa" || isDetailOpen() || isDockOpen() || e.altKey || e.metaKey || e.ctrlKey) return;
    const direction = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (direction) {
      e.preventDefault();
      if (isPixel()) walk(direction);
      else moveSelection(direction);
    } else if ((e.key === "Enter" || e.key === " ") && (e.target === document.body || e.target === stage)) {
      e.preventDefault();
      enter();
    }
  });
}

function bindPad(): void {
  let hold = 0;
  for (const button of document.querySelectorAll<HTMLElement>(".pad button")) {
    const direction = PAD[button.dataset.d ?? ""];
    button.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      walk(direction);
      clearInterval(hold);
      hold = window.setInterval(() => walk(direction), HOLD_MS);
    });
    for (const type of ["pointerup", "pointerleave", "pointercancel"]) {
      button.addEventListener(type, () => clearInterval(hold));
    }
    button.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      walk(direction);
    });
  }
}

export function initMap(): void {
  bindLabels();
  bindKeyboard();
  bindPad();
  enterButton.addEventListener("click", enter);
  addEventListener("hashchange", navigate);
  addEventListener("resize", () => {
    if (view !== "mapa") return;
    resize();
    draw();
  });
  onReducedMotionChange(() => {
    if (view === "mapa") draw();
  });
  onVillage({ onEnter: (place) => openDestination(place.go), onArrive: updateMessage });

  onSkinChange((skin) => {
    mapCanvas.style.display = skin === "pixel" ? "none" : "block";
    villageCanvas.style.display = skin === "pixel" ? "block" : "none";
    updateTexts();
  });
  onLangChange(updateTexts);
}

/** Reescreve os textos do mapa quando o tema ou o idioma muda. */
function updateTexts(): void {
  const { hint, go } = t().themes[currentSkin()];
  byId("m-hint").textContent = hint;
  enterButton.textContent = go;
  lastMessage = "";
  if (view === "mapa") refresh();
  else updateMessage();
}

/** Abre a tela pedida na URL e liga o desenho. Chamar depois que o tema foi aplicado. */
export function startMap(): void {
  if (viewFromHash() === "mapa") showView("mapa");
  startLoop();
}
