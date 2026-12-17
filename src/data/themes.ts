export const SKINS = ["tatico", "pixel", "tinta", "runas"] as const;
export type Skin = (typeof SKINS)[number];

export interface Theme {
  name: string;
  game: string;
  colors: [string, string];
  /** Textos que mudam de tom conforme o tema. */
  words: { hint: string; go: string; sheet: string; idle: string };
}

export const THEMES: Record<Skin, Theme> = {
  tatico: {
    name: "Tático",
    game: "The Division",
    colors: ["#0a0c0f", "#ff6a00"],
    words: { hint: "Setas escolhem o alvo · Enter abre", go: "Abrir", sheet: "Ficha do agente", idle: "" },
  },
  pixel: {
    name: "Pixel",
    game: "Pokémon",
    colors: ["#7ac35a", "#c83232"],
    words: {
      hint: "Setas ou WASD pra andar · entre pelas portas",
      go: "Entrar",
      sheet: "Cartão de treinador",
      idle: "Ande até uma porta pra entrar. Cada casa é um lugar.",
    },
  },
  tinta: {
    name: "Tinta",
    game: "Ghost of Tsushima",
    colors: ["#efe6d2", "#a3221a"],
    words: {
      hint: "Setas escolhem o destino · o vento mostra o caminho",
      go: "Seguir o vento",
      sheet: "Ficha do viajante",
      idle: "",
    },
  },
  runas: {
    name: "Runas",
    game: "God of War Ragnarök",
    colors: ["#0d1418", "#d4a74f"],
    words: { hint: "Setas escolhem o reino · Enter viaja", go: "Viajar", sheet: "Saga do Ph", idle: "" },
  },
};

export function isSkin(value: string | null | undefined): value is Skin {
  return SKINS.includes(value as Skin);
}
