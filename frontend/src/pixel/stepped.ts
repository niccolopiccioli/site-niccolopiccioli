/** Angoli "a pixel" per elementi di misura libera: un clip-path a scalini. */

type Step = readonly [number, number];

/** Profilo dell'angolo alto-sx, in pixel della griglia, dal lato sinistro al lato alto. */
const CORNERS = {
  /** raggio ampio (telefono) */
  round: [[0, 6], [1, 6], [1, 4], [2, 4], [2, 2], [4, 2], [4, 1], [6, 1], [6, 0]],
  /** raggio medio (tablet, monitor) */
  soft: [[0, 3], [1, 3], [1, 1], [3, 1], [3, 0]],
  /** un solo gradino (schermi, tacca) */
  nick: [[0, 1], [1, 1], [1, 0]],
} satisfies Record<string, Step[]>;

/** `unit` è il lato di un pixel in unità CSS (es. "1cqw"). */
export function steppedClip(corner: keyof typeof CORNERS, unit: string): string {
  const pts: readonly Step[] = CORNERS[corner];
  const back = [...pts].reverse();
  const near = (n: number) => (n === 0 ? '0px' : `calc(${unit} * ${n})`);
  const far = (n: number) => (n === 0 ? '100%' : `calc(100% - ${unit} * ${n})`);
  return `polygon(${[
    ...pts.map(([x, y]) => `${near(x)} ${near(y)}`),
    ...back.map(([x, y]) => `${far(x)} ${near(y)}`),
    ...pts.map(([x, y]) => `${far(x)} ${far(y)}`),
    ...back.map(([x, y]) => `${near(x)} ${far(y)}`),
  ].join(', ')})`;
}
