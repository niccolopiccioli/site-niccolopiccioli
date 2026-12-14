import { Grid, Palette, box, createGrid, paintCircle, paintDitherEllipse, rect, rng, stamp } from './grid';

/** Palette condivisa: navy, crema, blu + legno e piante. */
export const PALETTE: Palette = {
  K: '#0e1b3d', // contorno navy
  G: '#24345c', // cornice scura
  D: '#101d40', // schermo
  M: '#4d5f8c', // codice spento
  Y: '#9db8ff', // blu chiaro acceso
  y: '#5b82f0', // blu medio
  W: '#fbf6ec', // carta crema
  L: '#d6ccb8', // crema scura
  w: '#dcb27a', // legno chiaro
  b: '#a87a48', // legno scuro
  p: '#9fbf8a', // foglia chiara (salvia)
  P: '#5f8a6a', // foglia scura
  t: '#d08a5e', // terracotta
  T: '#a5623f', // terracotta scura
  h: '#e2e9fb', // alone blu
  H: '#bccdf6', // bordo alone
  s: '#e2d8c4', // ombra retinata
};

const rep = (c: string, n: number) => c.repeat(n);

/* ---------- Scrivania: laptop, piantina, tazza ---------- */

const CODE_LINES = [
  'YYYDMMMMMDDDDDDDDD',
  'DDYYYYDMMMDYYDDDDD',
  'DDDDMMMMMMDDDDDDDD',
  'DDYYYDMMMMMMMDDDDD',
  'YYYYYDDDDDDDDDDDDD',
  'DDMMMMDYYYYYDDDDDD',
  'DDDDYYYDMMMDDDDDDD',
  'YDDDDDDDDDDDDDDDDD',
];

const LAPTOP_SCREEN = [
  rep('K', 22),
  'K' + rep('G', 20) + 'K',
  'KG' + rep('D', 18) + 'GK',
  ...CODE_LINES.map((l) => 'KG' + l + 'GK'),
  'KG' + rep('D', 18) + 'GK',
  'K' + rep('G', 20) + 'K',
  rep('K', 22),
];

const LAPTOP_BASE = [
  '..' + rep('K', 24) + '..',
  '.K' + 'W' + rep('LW', 11) + 'W' + 'K.',
  rep('K', 28),
];

const DESK = [
  rep('K', 44),
  'K' + rep('w', 42) + 'K',
  'K' + rep('b', 42) + 'K',
  rep('K', 44),
  ...Array.from({ length: 5 }, () => '...KbK' + rep('.', 32) + 'KbK...'),
];

const PLANT = [
  '...KKK..',
  '.KKpppK.',
  'KppPpppK',
  'KpPppPpK',
  'KppPpPpK',
  '.KpppPK.',
  '..KKPKK.',
  'KKKKKKKK',
  'KttttttK',
  '.KttTtK.',
  '.KtTttK.',
  '.KKKKKK.',
];

const MUG = [
  'KKKKK..',
  'KWWWKK.',
  'KWYWK.K',
  'KWWWK.K',
  'KWWWKK.',
  'KKKKK..',
];

const STEAM = ['.L.', 'L..', '.L.'];

function buildDesk(): Grid {
  const g = createGrid(48, 36);
  paintCircle(g, 24, 15, 14.5, 'h', 'H');
  paintDitherEllipse(g, 24, 33.5, 21, 2.6, 's');
  stamp(g, DESK, 2, 24);
  stamp(g, LAPTOP_BASE, 10, 21);
  stamp(g, LAPTOP_SCREEN, 13, 7);
  stamp(g, PLANT, 3, 12);
  stamp(g, MUG, 39, 18);
  stamp(g, STEAM, 40, 14);
  return g;
}

/* ---------- Hero: browser con mini-sito, smartphone, badge deploy ---------- */

const HERO_W = 60;
const HERO_H = 48;

const CURSOR = [
  'K......',
  'KK.....',
  'KWK....',
  'KWWK...',
  'KWWWK..',
  'KWWWWK.',
  'KWWWWWK',
  'KWWKKKK',
  'KWK....',
  'KK.....',
  'K......',
];

const BADGE = [
  '.KKKKKKK.',
  'KyyyyyyyK',
  'KyyyyyWyK',
  'KyyyyWWyK',
  'KyWyWWyyK',
  'KyWWWyyyK',
  'KyyWyyyyK',
  'KyyyyyyyK',
  '.KKKKKKK.',
];

function drawBrowser(g: Grid, x: number, y: number) {
  const w = 40;
  const h = 28;
  box(g, x, y, w, h, 'K', 'W');
  // barra del titolo con semafori e indirizzo
  rect(g, x + 1, y + 1, w - 2, 4, 'L');
  rect(g, x + 2, y + 2, 2, 2, 't');
  rect(g, x + 5, y + 2, 2, 2, 'w');
  rect(g, x + 8, y + 2, 2, 2, 'p');
  rect(g, x + 12, y + 2, 22, 2, 'W');
  rect(g, x + 1, y + 5, w - 2, 1, 'K');
  // nav del mini-sito
  rect(g, x + 3, y + 8, 3, 2, 'y');
  rect(g, x + 24, y + 9, 3, 1, 'L');
  rect(g, x + 29, y + 9, 3, 1, 'L');
  rect(g, x + 34, y + 9, 3, 1, 'L');
  // titolo, testo, bottone
  rect(g, x + 3, y + 12, 17, 2, 'G');
  rect(g, x + 3, y + 15, 12, 2, 'G');
  rect(g, x + 3, y + 18, 15, 1, 'L');
  rect(g, x + 3, y + 20, 11, 1, 'L');
  rect(g, x + 3, y + 22, 8, 2, 'y');
  // immagine con sole e montagne
  box(g, x + 22, y + 11, 15, 12, 'H', 'h');
  rect(g, x + 32, y + 13, 2, 2, 'w');
  for (let i = 0; i < 5; i++) rect(g, x + 24 + i, y + 21 - i, 9 - 2 * i, 1, 'y');
  for (let i = 0; i < 3; i++) rect(g, x + 30 + i, y + 21 - i, 6 - 2 * i, 1, 'M');
  // card in fondo
  rect(g, x + 3, y + 25, 10, 2, 's');
  rect(g, x + 15, y + 25, 10, 2, 's');
  rect(g, x + 27, y + 25, 10, 2, 's');
}

function drawPhone(g: Grid, x: number, y: number) {
  const w = 15;
  const h = 28;
  box(g, x, y, w, h, 'K', 'G');
  rect(g, x + 2, y + 3, w - 4, h - 6, 'W');
  rect(g, x + 6, y + 1, 3, 1, 'K');
  rect(g, x + 2, y + 3, w - 4, 3, 'y');
  rect(g, x + 4, y + 8, 7, 5, 'h');
  rect(g, x + 4, y + 14, 7, 1, 'L');
  rect(g, x + 4, y + 16, 5, 1, 'L');
  rect(g, x + 4, y + 19, 7, 2, 'y');
  rect(g, x + 4, y + 22, 7, 2, 's');
  rect(g, x + 5, y + h - 2, 5, 1, 'M');
}

function buildHeroBase(): Grid {
  const g = createGrid(HERO_W, HERO_H);
  paintCircle(g, 29, 23, 21, 'h', 'H');
  paintDitherEllipse(g, 30, 45.5, 26, 2.4, 's');
  drawBrowser(g, 4, 8);
  return g;
}

/** Cursore separato: si muove e "clicca" il bottone del mini-sito. */
function buildHeroCursor(): Grid {
  const g = createGrid(HERO_W, HERO_H);
  stamp(g, CURSOR, 12, 31);
  return g;
}

/** Raggi del click attorno alla punta del cursore (12,31). */
function buildHeroBurst(): Grid {
  const g = createGrid(HERO_W, HERO_H);
  [[12, 29], [12, 28], [10, 31], [9, 31], [10, 29], [9, 28]].forEach(([x, y]) => { g[y][x] = 'y'; });
  return g;
}

function buildHeroPhone(): Grid {
  const g = createGrid(HERO_W, HERO_H);
  drawPhone(g, 40, 16);
  return g;
}

function buildHeroBadge(): Grid {
  const g = createGrid(HERO_W, HERO_H);
  stamp(g, BADGE, 38, 3);
  return g;
}

/* ---------- Razzo (spedire in produzione) ---------- */

const ROCKET = [
  '......KK......',
  '.....KWWK.....',
  '....KWWWLK....',
  '....KWWWLK....',
  '...KWWWWWLK...',
  '...KWKKKWLK...',
  '...KWKYKWLK...',
  '...KWKKKWLK...',
  '...KWWWWWLK...',
  '...KWWWWWLK...',
  '..KKWWWWWLKK..',
  '.KGKWWWWWLKGK.',
  'KGGKWWWWWLKGGK',
  'KGGKKKKKKKKGGK',
  'KKK.KGGGGK.KKK',
  '.....YYYY.....',
  '.....YyyY.....',
  '......yy......',
  '......Y.......',
  '.......y......',
];

function buildRocket(): Grid {
  const g = createGrid(30, 30);
  paintCircle(g, 15, 14, 13.5, 'h', 'H');
  stamp(g, ROCKET, 8, 4);
  return g;
}

/* ---------- Scintilla a 4 punte ---------- */

export const SPARKLE: Grid = ['..K..', '..K..', 'KK.KK', '..K..', '..K..'].map((r) => r.split(''));

/* ---------- Paesaggio del footer (montagne a gradini + pini) ---------- */

export const LANDSCAPE_PALETTE: Palette = {
  a: '#ece3cf', // monti lontani crema
  c: '#cdd3e2', // blu-grigio
  e: '#93a3c7', // blu polvere
  f: '#3b4a72', // colline
  K: '#0e1b3d', // pini navy (si fonde col footer)
  Y: '#f3e4c2', // lucciole crema
};

function buildLandscape(w = 240, h = 46): Grid {
  const g = createGrid(w, h);
  const rand = rng(20261128);

  // strati di montagne: [carattere, base, ampiezza, frequenze]
  const layers: [string, number, number, number[]][] = [
    ['a', 30, 12, [0.021, 0.047]],
    ['c', 23, 10, [0.032, 0.071]],
    ['e', 16, 7, [0.05, 0.11]],
  ];
  layers.forEach(([c, base, amp, freqs], li) => {
    const phase = rand() * 10;
    for (let x = 0; x < w; x++) {
      const n = freqs.reduce((acc, f, i) => acc + Math.sin(x * f + phase * (i + 1)) / (i + 1), 0);
      // quantizzato a gradini da 2 colonne per l'effetto pixel
      const xx = x - (x % 2);
      const n2 = freqs.reduce((acc, f, i) => acc + Math.sin(xx * f + phase * (i + 1)) / (i + 1), 0);
      const height = Math.round(base + amp * (li === 0 ? n2 : n) * 0.7);
      for (let y = h - height; y < h; y++) if (y >= 0) g[y][x] = c;
    }
  });

  // fascia collinare scura
  for (let x = 0; x < w; x++) {
    const height = 9 + Math.round(2 * Math.sin(x * 0.09) + Math.sin(x * 0.23));
    for (let y = h - height; y < h; y++) g[y][x] = 'f';
  }

  // pini: triangoli a gradini (pendenza 2), altezze variabili
  const trees = createGrid(w, 1)[0].map(() => 0);
  let x = 2;
  while (x < w) {
    const th = 7 + Math.floor(rand() * 9);
    for (let dx = -Math.ceil(th / 2); dx <= Math.ceil(th / 2); dx++) {
      const tx = x + dx;
      if (tx < 0 || tx >= w) continue;
      const colH = th - 2 * Math.abs(dx);
      trees[tx] = Math.max(trees[tx], colH);
    }
    x += 3 + Math.floor(rand() * 6);
  }
  for (let tx = 0; tx < w; tx++) {
    const colH = 4 + trees[tx];
    for (let y = h - colH; y < h; y++) if (y >= 0) g[y][tx] = 'K';
  }

  // lucciole crema
  for (let i = 0; i < 7; i++) {
    const fx = Math.floor(rand() * w);
    const fy = 10 + Math.floor(rand() * 14);
    if (g[fy][fx] !== 'K') g[fy][fx] = 'Y';
  }
  return g;
}

export const DESK_GRID = buildDesk();
export const HERO_BASE_GRID = buildHeroBase();
export const HERO_PHONE_GRID = buildHeroPhone();
export const HERO_BADGE_GRID = buildHeroBadge();
export const HERO_CURSOR_GRID = buildHeroCursor();
export const HERO_BURST_GRID = buildHeroBurst();
export const ROCKET_GRID = buildRocket();
export const LANDSCAPE_GRID = buildLandscape();
