/** Geometria per appoggiare un rettangolo HTML su quattro punti qualsiasi. */

export type Point = readonly [number, number];
/** Angoli in ordine: alto-sx, alto-dx, basso-dx, basso-sx. */
export type Quad = readonly [Point, Point, Point, Point];

export const mapQuad = (q: Quad, fn: (p: Point) => Point): Quad =>
  [fn(q[0]), fn(q[1]), fn(q[2]), fn(q[3])];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const lerpQuad = (a: Quad, b: Quad, t: number): Quad => {
  const at = (i: 0 | 1 | 2 | 3): Point => [lerp(a[i][0], b[i][0], t), lerp(a[i][1], b[i][1], t)];
  return [at(0), at(1), at(2), at(3)];
};

export const rectQuad = (x: number, y: number, w: number, h: number): Quad =>
  [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/** `matrix3d` che porta un elemento w×h (transform-origin 0 0) sui quattro angoli dati. */
export function quadMatrix(w: number, h: number, [p0, p1, p2, p3]: Quad): string {
  const dx1 = p1[0] - p2[0];
  const dy1 = p1[1] - p2[1];
  const dx2 = p3[0] - p2[0];
  const dy2 = p3[1] - p2[1];
  const sx = p0[0] - p1[0] + p2[0] - p3[0];
  const sy = p0[1] - p1[1] + p2[1] - p3[1];
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det;
  const k = (dx1 * sy - sx * dy1) / det;
  const m = [
    (p1[0] - p0[0] + g * p1[0]) / w, (p1[1] - p0[1] + g * p1[1]) / w, 0, g / w,
    (p3[0] - p0[0] + k * p3[0]) / h, (p3[1] - p0[1] + k * p3[1]) / h, 0, k / h,
    0, 0, 1, 0,
    p0[0], p0[1], 0, 1,
  ];
  return `matrix3d(${m.map((n) => n.toFixed(9)).join(',')})`;
}
