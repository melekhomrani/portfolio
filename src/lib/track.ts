export type Point = readonly [x: number, y: number];

/** SVG path through `points`, with every corner rounded off by up to `r`. */
export function track(points: readonly Point[], r: number, closed = false): string {
  const n = points.length;
  const at = ([x, y]: Point) => `${+x.toFixed(1)} ${+y.toFixed(1)}`;
  const toward = (from: Point, to: Point): Point => {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const t = Math.min(r, length / 2) / length;
    return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
  };
  const corner = (i: number) => {
    const point = points[i]!;
    const before = toward(point, points[(i - 1 + n) % n]!);
    const after = toward(point, points[(i + 1) % n]!);
    return `${at(before)}Q${at(point)} ${at(after)}`;
  };

  if (closed) return 'M' + points.map((_, i) => corner(i)).join('L') + 'Z';
  const middle = points.slice(1, -1).map((_, i) => 'L' + corner(i + 1));
  return `M${at(points[0]!)}${middle.join('')}L${at(points[n - 1]!)}`;
}
