import { seededRandom } from "../lib/random";

const r = seededRandom(23);
/** Runas do anel: ângulo e três variações de traço. */
export const GLYPHS: number[][] = Array.from({ length: 40 }, (_, i) => [(i / 40) * 6.283, r(), r(), r()]);
