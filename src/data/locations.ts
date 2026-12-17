import type { ProjectId } from "./projects";

export type PlaceId = "sobre" | "escritos" | "estudos" | "contato";
export type LocationId = PlaceId | ProjectId;

/** O que abre quando a pessoa entra num lugar do mapa. */
export type Destination = "sheet" | "posts" | "studies" | "contact" | `item:${ProjectId}`;

/** Onde cada lugar fica. Nomes e resumos ficam em `src/i18n`. */
export interface Location {
  id: LocationId;
  go: Destination;
  isProject: boolean;
  /** Posição em % do mapa, em tela larga e em tela alta. */
  wide: [x: number, y: number];
  tall: [x: number, y: number];
  /** Casa na vila pixel em tela larga: coluna e linha. Em tela alta a vila se organiza sozinha. */
  house: [column: number, row: number];
  roof: string;
}

export const LOCATIONS: Location[] = [
  {
    id: "sobre",
    go: "sheet",
    isProject: false,
    wide: [44, 50],
    tall: [62, 46],
    house: [3, 8],
    roof: "#ff6a00",
  },
  {
    id: "decasa",
    go: "item:decasa",
    isProject: true,
    wide: [5, 30],
    tall: [20, 10],
    house: [2, 2],
    roof: "#d83a3a",
  },
  {
    id: "traddy",
    go: "item:traddy",
    isProject: true,
    wide: [16, 12],
    tall: [62, 10],
    house: [6, 2],
    roof: "#3b5dc9",
  },
  {
    id: "moody",
    go: "item:moody",
    isProject: true,
    wide: [31, 6],
    tall: [20, 22],
    house: [10, 2],
    roof: "#8a4fd8",
  },
  {
    id: "taskflow",
    go: "item:taskflow",
    isProject: true,
    wide: [47, 8],
    tall: [62, 22],
    house: [14, 2],
    roof: "#2f9a6a",
  },
  {
    id: "eyesearch",
    go: "item:eyesearch",
    isProject: true,
    wide: [62, 12],
    tall: [20, 34],
    house: [18, 2],
    roof: "#1f8a9e",
  },
  {
    id: "finhab",
    go: "item:finhab",
    isProject: true,
    wide: [76, 22],
    tall: [62, 34],
    house: [22, 2],
    roof: "#5c6b7a",
  },
  {
    id: "selfmaxxing",
    go: "item:selfmaxxing",
    isProject: true,
    wide: [79, 46],
    tall: [20, 46],
    house: [26, 2],
    roof: "#e0569a",
  },
  {
    id: "escritos",
    go: "posts",
    isProject: false,
    wide: [10, 74],
    tall: [20, 60],
    house: [10, 8],
    roof: "#a0522d",
  },
  {
    id: "estudos",
    go: "studies",
    isProject: false,
    wide: [44, 90],
    tall: [62, 60],
    house: [17, 8],
    roof: "#4b8bbe",
  },
  {
    id: "contato",
    go: "contact",
    isProject: false,
    wide: [76, 74],
    tall: [41, 74],
    house: [24, 8],
    roof: "#f28c28",
  },
];
