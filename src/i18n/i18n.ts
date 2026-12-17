import type { Dictionary } from "./dictionary";
import { en } from "./en";
import { pt } from "./pt";

const DICTIONARIES = { pt, en };
export type Lang = keyof typeof DICTIONARIES;

const STORAGE_KEY = "ph-lang-v1";
const HTML_LANG: Record<Lang, string> = { pt: "pt-BR", en: "en" };
const listeners: (() => void)[] = [];
let current: Lang = "pt";

/** Textos no idioma atual. */
export function t(): Dictionary {
  return DICTIONARIES[current];
}

export function onLangChange(listener: () => void): void {
  listeners.push(listener);
}

function isLang(value: string | null | undefined): value is Lang {
  return value === "pt" || value === "en";
}

function isUiKey(key: string | undefined): key is keyof Dictionary["ui"] {
  return key !== undefined && key in pt.ui;
}

function apply(lang: Lang): void {
  current = lang;
  const { ui } = t();
  document.documentElement.lang = HTML_LANG[lang];
  for (const node of document.querySelectorAll<HTMLElement>("[data-i18n]")) {
    if (isUiKey(node.dataset.i18n)) node.textContent = ui[node.dataset.i18n];
  }
  for (const node of document.querySelectorAll<HTMLElement>("[data-i18n-aria]")) {
    if (isUiKey(node.dataset.i18nAria)) node.setAttribute("aria-label", ui[node.dataset.i18nAria]);
  }
  for (const button of document.querySelectorAll<HTMLElement>("[data-lang]")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  }
  listeners.forEach((listener) => listener());
}

function preferredLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    // Armazenamento bloqueado: usa o idioma do navegador.
  }
  return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

/** Aplica o idioma salvo ou o do navegador. Chamar depois que os módulos registraram seus listeners. */
export function initLang(): void {
  for (const button of document.querySelectorAll<HTMLElement>("[data-lang]")) {
    button.addEventListener("click", () => {
      const { lang } = button.dataset;
      if (!isLang(lang) || lang === current) return;
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Sem armazenamento, o idioma vale só para esta visita.
      }
      apply(lang);
    });
  }
  apply(preferredLang());
}
