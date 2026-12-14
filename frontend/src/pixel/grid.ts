/**
 * Mini motore pixel-art: una griglia di caratteri (un carattere = un pixel,
 * "." = trasparente) che diventa SVG con rect uniti per riga.
 */
export type Grid = string[][];
export type Palette = Record<string, string>;

export function createGrid(w: number, h: number): Grid {
  return Array.from({ length: h }, () => Array.from({ length: w }, () => '.'));
}

/** Copia uno sprite (righe di caratteri) sulla griglia; "." non sovrascrive. */
export function stamp(grid: Grid, sprite: string[], x: number, y: number) {
  sprite.forEach((row, dy) => {
    const gy = y + dy;
    if (gy < 0 || gy >= grid.length) return;
    for (let dx = 0; dx < row.length; dx++) {
      const gx = x + dx;
      const c = row[dx];
      if (c === '.' || gx < 0 || gx >= grid[gy].length) continue;
      grid[gy][gx] = c;
    }
  });
}

/** Rettangolo pieno (tagliato ai bordi della griglia). */
export function rect(grid: Grid, x: number, y: number, w: number, h: number, c: string) {
  for (let yy = y; yy < y + h; yy++) {
    if (yy < 0 || yy >= grid.length) continue;
    for (let xx = x; xx < x + w; xx++) {
      if (xx < 0 || xx >= grid[yy].length) continue;
      grid[yy][xx] = c;
    }
  }
}

/** Rettangolo con contorno di 1 pixel. */
export function box(grid: Grid, x: number, y: number, w: number, h: number, outline: string, fill: string) {
  rect(grid, x, y, w, h, outline);
  rect(grid, x + 1, y + 1, w - 2, h - 2, fill);
}

/** Cerchio rasterizzato: riempimento + anello di bordo. */
export function paintCircle(grid: Grid, cx: number, cy: number, r: number, fill: string, ring: string) {
  grid.forEach((row, y) => {
    row.forEach((_, x) => {
      const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
      if (d <= r - 1.4) row[x] = fill;
      else if (d <= r) row[x] = ring;
    });
  });
}

/** Ellisse "retinata" a scacchi (ombra a terra). */
export function paintDitherEllipse(grid: Grid, cx: number, cy: number, rx: number, ry: number, c: string) {
  grid.forEach((row, y) => {
    row.forEach((_, x) => {
      const nx = (x + 0.5 - cx) / rx;
      const ny = (y + 0.5 - cy) / ry;
      const d = nx * nx + ny * ny;
      if (d > 1) return;
      // centro pieno, bordo a scacchi
      if (d < 0.45 || (x + y) % 2 === 0) row[x] = c;
    });
  });
}

export interface Run { x: number; y: number; w: number; c: string }

/** Unisce i pixel uguali consecutivi su ogni riga. */
export function toRuns(grid: Grid, palette: Palette): Run[] {
  const runs: Run[] = [];
  grid.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x];
      let w = 1;
      while (x + w < row.length && row[x + w] === c) w++;
      if (c !== '.' && palette[c]) runs.push({ x, y, w, c: palette[c] });
      x += w;
    }
  });
  return runs;
}

/** PRNG deterministico (mulberry32): stesse illustrazioni a ogni render. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
