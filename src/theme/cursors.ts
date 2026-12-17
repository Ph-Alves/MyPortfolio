import type { Skin } from "../data/themes";
import { spriteToSvg } from "../scenes/sprites";

const ARROW = [
  "K..........",
  "KK.........",
  "KWK........",
  "KWWK.......",
  "KWWWK......",
  "KWWWWK.....",
  "KWWWWWK....",
  "KWWWWWWK...",
  "KWWWWWWWK..",
  "KWWWWKKKKK.",
  "KWWKWWK....",
  "KWK.KWWK...",
  "KK..KWWK...",
  "K....KWWK..",
  ".....KWWK..",
  "......KK...",
];
function cur(svg: string, hx: number, hy: number, fb: string): string {
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${hx} ${hy}, ${fb}`;
}
const S32 = "<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'>";
/** Cursor normal e cursor de clique de cada tema. */
export const CURSORS: Record<Skin, [normal: string, pointer: string]> = {
  tatico: [
    cur(
      `${S32}<g fill='none' stroke='#0a0c0f' stroke-width='4'><circle cx='16' cy='16' r='7'/><path d='M16 2v7M16 23v7M2 16h7M23 16h7'/></g><g fill='none' stroke='#ff6a00' stroke-width='2'><circle cx='16' cy='16' r='7'/><path d='M16 2v7M16 23v7M2 16h7M23 16h7'/></g><circle cx='16' cy='16' r='1.5' fill='#ff6a00'/></svg>`,
      16,
      16,
      "crosshair",
    ),
    cur(
      `${S32}<g fill='none' stroke='#ff6a00' stroke-width='2'><path d='M4 10V4h6M22 4h6v6M28 22v6h-6M10 28H4v-6'/></g><circle cx='16' cy='16' r='4' fill='#ff6a00' stroke='#0a0c0f' stroke-width='2'/></svg>`,
      16,
      16,
      "pointer",
    ),
  ],
  pixel: [
    cur(spriteToSvg(ARROW, { K: "#1a1c2c", W: "#ffffff" }, 2), 0, 0, "auto"),
    cur(spriteToSvg(ARROW, { K: "#1a1c2c", W: "#f7d04a" }, 2), 0, 0, "pointer"),
  ],
  tinta: [
    cur(
      `${S32}<path d='M8 24c4-1 9-6 13-12l3-5c1-2 3-1 2 1l-3 6c-4 6-9 10-15 11z' fill='#1c1a17' stroke='#efe6d2' stroke-width='1.2'/><circle cx='7' cy='25' r='2.4' fill='#1c1a17'/></svg>`,
      6,
      26,
      "auto",
    ),
    cur(
      `${S32}<path d='M16 5a11 11 0 1 1-9.6 5.6' fill='none' stroke='#efe6d2' stroke-width='6' stroke-linecap='round'/><path d='M16 5a11 11 0 1 1-9.6 5.6' fill='none' stroke='#a3221a' stroke-width='3.5' stroke-linecap='round'/><circle cx='16' cy='16' r='2' fill='#a3221a'/></svg>`,
      16,
      16,
      "pointer",
    ),
  ],
  runas: [
    cur(
      `${S32}<path d='M16 3 27 16 16 29 5 16z' fill='none' stroke='#0d1418' stroke-width='4'/><path d='M16 3 27 16 16 29 5 16z' fill='none' stroke='#d4a74f' stroke-width='2'/><path d='M16 10v12M12 14l4-4 4 4' fill='none' stroke='#d4a74f' stroke-width='1.6'/></svg>`,
      16,
      16,
      "auto",
    ),
    cur(
      `${S32}<path d='M16 3 27 16 16 29 5 16z' fill='#d4a74f' stroke='#0d1418' stroke-width='2'/><path d='M16 10v12M12 14l4-4 4 4' fill='none' stroke='#0d1418' stroke-width='1.8'/></svg>`,
      16,
      16,
      "pointer",
    ),
  ],
};
