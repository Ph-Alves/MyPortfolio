export const SKINS = ["tatico", "pixel", "tinta", "runas"] as const;
export type Skin = (typeof SKINS)[number];

/** O que não muda com o idioma. Nome e textos de cada tema ficam em `src/i18n`. */
export const THEMES: Record<Skin, { game: string; colors: [string, string] }> = {
  tatico: { game: "The Division", colors: ["#0a0c0f", "#ff6a00"] },
  pixel: { game: "Pokémon", colors: ["#7ac35a", "#c83232"] },
  tinta: { game: "Ghost of Tsushima", colors: ["#efe6d2", "#a3221a"] },
  runas: { game: "God of War Ragnarök", colors: ["#0d1418", "#d4a74f"] },
};

export function isSkin(value: string | null | undefined): value is Skin {
  return SKINS.includes(value as Skin);
}
