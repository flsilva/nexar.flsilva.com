import { Block } from "./Block";
import { BreakBlock } from "./BreakBlock";
import { line, pt, shape } from "./iso";

/* Small drawings, one for each answer to "Why Nexar?". Decorative. */

const LAYERS = [0, 1, 2];

interface ModuleProps {
  u: number;
  z?: number;
  w?: number;
  d?: number;
  h?: number;
  className?: string;
}

const Module = ({ u, z = 0, w = 40, d = 96, h = 16, className }: ModuleProps) => (
  <g className={className}>
    {LAYERS.map((i) => (
      <Block key={i} u={u} z={z + i * (h + 3)} w={w} d={d} h={h} />
    ))}
  </g>
);

const Detail = ({
  viewBox,
  children,
}: {
  viewBox: string;
  children: React.ReactNode;
}) => (
  <svg
    className="detail-drawing"
    viewBox={viewBox}
    preserveAspectRatio="xMinYMid"
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

const footprint = (u: number, w: number, d: number) =>
  shape(pt(u, 0), pt(u + w, 0), pt(u + w, d), pt(u, d));

/** A finished module is lowered into its place in the row. */
export const ModuleInPlace = () => {
  const u = 92;
  const lift = 66;
  return (
    <Detail viewBox="-90 -112 212 236">
      <path className="hidden-line" d={footprint(u, 40, 96)} />
      <Module u={0} />
      <Module u={46} />
      <path
        className="hidden-line"
        d={[pt(u, 96), pt(u + 40, 96), pt(u + 40, 0)]
          .map(([x, y]) => line([x, y - lift], [x, y]))
          .join("")}
      />
      <Module u={u} z={lift} className="picked" />
    </Detail>
  );
};

/** Many modules, same three layers, and room for more. */
export const ManyModules = () => (
  <Detail viewBox="-66 -52 432 308">
    {LAYERS.map((i) => (
      <g key={i}>
        {Array.from({ length: 16 }, (_, m) => (
          <Block key={m} u={m * 25} z={i * 15} w={21} d={70} h={12} />
        ))}
        <BreakBlock u={400} z={i * 15} w={14} d={70} h={12} />
      </g>
    ))}
  </Detail>
);

/** Different modules, one set of lines that they all line up with. */
export const SharedLines = () => (
  <Detail viewBox="-108 -74 366 266">
    <path
      className="hidden-line"
      d={LAYERS.flatMap((i) => [
        line(pt(-34, 84, i * 19 + 16), pt(290, 84, i * 19 + 16)),
        line(pt(-34, 0, i * 19 + 16), pt(290, 0, i * 19 + 16)),
      ]).join("")}
    />
    {[0, 104, 208].map((u) => (
      <Module key={u} u={u} d={84} w={48} />
    ))}
  </Detail>
);

/** The plan is already drawn: only the first module had to be built. */
export const DrawnPlan = () => (
  <Detail viewBox="-90 -64 212 184">
    <g className="planned">
      <Module u={0} />
      <Module u={46} />
    </g>
    <Module u={92} className="picked" />
  </Detail>
);

/** For the 404 page: one place in the row is empty. */
export const MissingModule = () => (
  <Detail viewBox="-90 -64 330 258">
    <Module u={0} />
    <Module u={46} />
    <g className="planned">
      <Module u={92} />
    </g>
    <Module u={138} />
  </Detail>
);
