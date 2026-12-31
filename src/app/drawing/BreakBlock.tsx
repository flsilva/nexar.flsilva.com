import { pt, shape, type Point } from "./iso";

interface BreakBlockProps {
  u: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  className?: string;
}

/**
 * A box cut short by a break line, the drafting convention for
 * "this part continues in the same way".
 */
export const BreakBlock = ({
  u,
  z = 0,
  w,
  d,
  h,
  className = "",
}: BreakBlockProps) => {
  const s = Math.min(w * 0.55, d * 0.11);
  const cut: Point[] = [
    [w, 0],
    [w, 0.4 * d],
    [w - s, 0.44 * d],
    [w + s, 0.56 * d],
    [w, 0.6 * d],
    [w, d],
  ];
  const edge = (height: number) =>
    cut.map(([du, v]) => pt(u + du, v, z + height));

  return (
    <g className={`box ${className}`}>
      <path
        className="face-left"
        d={shape(pt(u, d, z + h), pt(u + w, d, z + h), pt(u + w, d, z), pt(u, d, z))}
      />
      <path
        className="face-right"
        d={shape(...edge(h), ...edge(0).reverse())}
      />
      <path
        className="face-top"
        d={shape(pt(u, 0, z + h), ...edge(h), pt(u, d, z + h))}
      />
    </g>
  );
};
