/*
 * Three tangled strands that end up as three parallel lines, one per layer.
 * Decorative.
 */
const STRANDS = [
  { fx: 3, fy: 4, phase: 0.4, turns: 1, y: 84 },
  { fx: 4, fy: 5, phase: 1.7, turns: 1, y: 110 },
  { fx: 5, fy: 3, phase: 2.9, turns: 1, y: 136 },
];

const strand = ({ fx, fy, phase, y }: (typeof STRANDS)[number]) => {
  const at = (t: number) => [
    150 + 128 * Math.sin(fx * t + phase) * (0.75 + 0.25 * Math.cos(t)),
    110 + 88 * Math.sin(fy * t + phase * 2) * (0.75 + 0.25 * Math.sin(2 * t)),
  ];
  const points = [];
  for (let i = 0; i <= 150; i++)
    points.push(at((i / 150) * 5.6).map((n) => n.toFixed(1)));
  const [x1, y1] = at(5.6);
  const [x0, y0] = at(5.56);
  const k = 60 / Math.hypot(x1 - x0, y1 - y0);
  const control = [x1 + (x1 - x0) * k, y1 + (y1 - y0) * k];
  return `M${points.join("L")}C${control.map((n) => n.toFixed(1))} 330,${y} 420,${y}L1000,${y}`;
};

export const Untangled = () => (
  <svg
    className="untangled"
    viewBox="0 0 1000 220"
    preserveAspectRatio="xMinYMid slice"
    aria-hidden="true"
    focusable="false"
  >
    {STRANDS.map((s) => (
      <path key={s.y} d={strand(s)} />
    ))}
  </svg>
);
