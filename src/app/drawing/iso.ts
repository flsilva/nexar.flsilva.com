/*
 * Isometric projection used by every drawing on the site.
 *
 * u runs along the row of modules (screen: down and to the right),
 * v runs from the back to the front (screen: down and to the left),
 * z goes up.
 */
const COS30 = Math.cos(Math.PI / 6);

const round = (n: number) => Math.round(n * 100) / 100;

export type Point = [x: number, y: number];

export const pt = (u: number, v: number, z = 0): Point => [
  round((u - v) * COS30),
  round((u + v) / 2 - z),
];

export const line = (...points: Point[]) => `M${points.join("L")}`;

export const shape = (...points: Point[]) => `${line(...points)}Z`;

/* Transforms that lay flat artwork, such as lettering, onto a plane. */
const c = round(COS30 * 1000) / 1000;

export const onTop = (u: number, v: number, z = 0) =>
  `matrix(${c} .5 ${-c} .5 ${pt(u, v, z).join(" ")})`;
