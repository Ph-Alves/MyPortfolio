/** Ponto em pixels CSS, relativo ao palco. */
export type Point = [x: number, y: number];

/** Tudo que uma cena do mapa precisa para desenhar um quadro. */
export interface SceneFrame {
  ctx: CanvasRenderingContext2D;
  /** Tamanho do canvas em pixels do dispositivo. */
  width: number;
  height: number;
  dpr: number;
  time: number;
  /** Posição de cada lugar, na ordem de LOCATIONS. */
  points: Point[];
  selected: number;
  /** Verdadeiro quando a pessoa pediu menos movimento. */
  still: boolean;
  /** Palavras escritas dentro do cenário, no idioma atual. */
  words: { here: string; sector: string; river: string };
}

export type MiniScene = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  dpr: number,
  time: number,
) => void;
