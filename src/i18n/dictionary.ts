import type { LocationId, PlaceId } from "../data/locations";
import type { LinkKind, ProjectId } from "../data/projects";
import type { Skin } from "../data/themes";

export type Row = [label: string, value: string];
export type Heading = [status: string, title: string, sub?: string];

interface PlaceText {
  sub: string;
  summary: string;
}

/** Tudo que muda com o idioma. Uma tradução incompleta não passa no `npm run build`. */
export interface Dictionary {
  /** Textos da interface. No index.html, `data-i18n` e `data-i18n-aria` apontam para estas chaves. */
  ui: {
    role: string;
    viewMap: string;
    hint: string;
    /** `{id}` vira uma palavra destacada: um projeto, um tema ou o Medium. */
    bio: string;
    langLabel: string;
    dockLabel: string;
    theme: string;
    credit: string;
    mapLabel: string;
    navLabel: string;
    navHome: string;
    navMap: string;
    navContact: string;
    valueTitle: string;
    softTitle: string;
    productTitle: string;
    photoAlt: string;
    padLabel: string;
    up: string;
    left: string;
    down: string;
    right: string;
    close: string;
    prev: string;
    next: string;
    gallery: string;
    about: string;
    highlights: string;
    myRole: string;
    village: string;
    here: string;
    sector: string;
    river: string;
    peekPosts: string;
    /** `{n}` é o nome do tema. */
    peekTheme: string;
    /** `{sub}` é o subtítulo do projeto. */
    peekProject: string;
    viewMedium: string;
    sheetSub: string;
    sheetAbout: string;
    career: string;
    profile: string;
    mail: string;
    copyMail: string;
    copied: string;
  };
  headings: Record<"posts" | "studies" | "contact", Heading>;
  links: Record<LinkKind, string>;
  themes: Record<Skin, { name: string; hint: string; go: string; sheet: string; idle: string }>;
  /** Projetos usam o próprio título no mapa; os outros lugares têm um nome por tema. */
  places: Record<PlaceId, PlaceText & { names: Record<Skin, string> }> &
    Record<Exclude<LocationId, PlaceId>, PlaceText>;
  projects: Record<
    ProjectId,
    {
      sub: string;
      status: string;
      about: string;
      highlights: string[];
      role: string;
      /** Texto alternativo de cada tela, na ordem dos arquivos. */
      shots: string[];
    }
  >;
  postTopics: string[];
  studies: [group: string, repos: Row[]][];
  highlights: string[];
  soft: string[];
  product: string[];
  career: Row[];
  sheet: Row[];
}
