import { PROJECTS } from "./projects";
import { SKINS, type Skin } from "./themes";

/** O que abre quando a pessoa entra num lugar do mapa. */
export type Destination = "sheet" | "posts" | "studies" | "contact" | `item:${string}`;

export interface Location {
  id: string;
  go: Destination;
  /** Nome do lugar em cada tema. */
  n: Record<Skin, string>;
  /** Linha pequena do rótulo. */
  sub: string;
  /** Resumo mostrado no painel de baixo. */
  s: string;
  /** Verdadeiro quando o lugar é um projeto. */
  app?: number;
  /** Posição em % do mapa, em tela larga e em tela alta. */
  w: [number, number];
  t: [number, number];
  /** Casa na vila pixel: coluna, linha e cor do telhado. */
  hx: number;
  hy: number;
  roof: string;
}

const RAW: (Omit<Location, "n"> & { n?: Record<Skin, string> })[] = [
  {
    id: "sobre",
    go: "sheet",
    n: { tatico: "Sobre mim", pixel: "Sobre mim", tinta: "Sobre mim", runas: "Sobre mim" },
    sub: "Ficha pessoal",
    s: "Quem eu sou e o que sei fazer.",
    w: [44, 50],
    t: [62, 46],
    hx: 3,
    hy: 8,
    roof: "#ff6a00",
  },
  {
    id: "decasa",
    app: 1,
    go: "item:decasa",
    sub: "App Store",
    s: "Caderno de receitas da família, por voz, foto ou texto.",
    w: [5, 30],
    t: [20, 10],
    hx: 2,
    hy: 2,
    roof: "#d83a3a",
  },
  {
    id: "traddy",
    app: 1,
    go: "item:traddy",
    sub: "Mac App Store",
    s: "Tradução na barra de menus do Mac.",
    w: [16, 12],
    t: [62, 10],
    hx: 6,
    hy: 2,
    roof: "#3b5dc9",
  },
  {
    id: "moody",
    app: 1,
    go: "item:moody",
    sub: "Mac App Store",
    s: "Modos de uso no Mac, trocados com um atalho.",
    w: [31, 6],
    t: [20, 22],
    hx: 10,
    hy: 2,
    roof: "#8a4fd8",
  },
  {
    id: "taskflow",
    app: 1,
    go: "item:taskflow",
    sub: "Mobile + API",
    s: "Tarefas, Pomodoro e matriz de Eisenhower.",
    w: [47, 8],
    t: [62, 22],
    hx: 14,
    hy: 2,
    roof: "#2f9a6a",
  },
  {
    id: "eyesearch",
    app: 1,
    go: "item:eyesearch",
    sub: "Acessibilidade",
    s: "Acha objetos com adesivo pra quem tem baixa visão.",
    w: [62, 12],
    t: [20, 34],
    hx: 18,
    hy: 2,
    roof: "#1f8a9e",
  },
  {
    id: "finhab",
    app: 1,
    go: "item:finhab",
    sub: "App Store",
    s: "Finanças e hábitos, feito sozinho e publicado.",
    w: [76, 22],
    t: [62, 34],
    hx: 22,
    hy: 2,
    roof: "#5c6b7a",
  },
  {
    id: "selfmaxxing",
    app: 1,
    go: "item:selfmaxxing",
    sub: "iOS + watchOS",
    s: "Desafios de pequenos desconfortos pra treinar a mente.",
    w: [79, 46],
    t: [20, 46],
    hx: 26,
    hy: 2,
    roof: "#e0569a",
  },
  {
    id: "escritos",
    go: "posts",
    n: { tatico: "Relatórios", pixel: "Biblioteca", tinta: "Pergaminhos", runas: "Pedras rúnicas" },
    sub: "Artigos no Medium",
    s: "Seis artigos sobre Swift, arquitetura, IA e carreira.",
    w: [10, 74],
    t: [20, 60],
    hx: 10,
    hy: 8,
    roof: "#a0522d",
  },
  {
    id: "estudos",
    go: "studies",
    n: { tatico: "Laboratório", pixel: "Escola", tinta: "Oficina", runas: "Forja" },
    sub: "Repos de estudo",
    s: "Os repositórios onde aprendo frameworks, arquitetura e outras linguagens.",
    w: [44, 90],
    t: [62, 60],
    hx: 17,
    hy: 8,
    roof: "#4b8bbe",
  },
  {
    id: "contato",
    go: "contact",
    n: { tatico: "Contato", pixel: "Contato", tinta: "Contato", runas: "Contato" },
    sub: "Fale comigo",
    s: "E-mail, LinkedIn, GitHub e Medium.",
    w: [76, 74],
    t: [41, 74],
    hx: 24,
    hy: 8,
    roof: "#f28c28",
  },
];

/** Projetos usam o próprio título em todos os temas. */
export const LOCATIONS: Location[] = RAW.map((l) => ({
  ...l,
  n: l.n ?? (Object.fromEntries(SKINS.map((k) => [k, PROJECTS[l.id].title])) as Record<Skin, string>),
}));
