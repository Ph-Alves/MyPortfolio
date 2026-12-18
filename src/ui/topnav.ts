import { byId } from "../lib/dom";
import { openDestination } from "./destinations";

/** A barra do canto superior esquerdo: Início, Mapa e Contato. */

function markCurrent(): void {
  const current = location.hash === "#mapa" ? "mapa" : "inicio";
  for (const link of document.querySelectorAll<HTMLElement>("[data-nav]")) {
    if (link.dataset.nav === current) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

export function initTopnav(): void {
  byId("nav-contact").addEventListener("click", () => openDestination("contact"));
  addEventListener("hashchange", markCurrent);
  markCurrent();
}
