import { Block } from "./Block";
import { BreakBlock } from "./BreakBlock";
import { PickArea } from "./PickArea";
import { line, onTop, pt, shape, type Point } from "./iso";
import "./app-drawing.css";

/* Module width, gap between modules, depth and layer thickness. */
const W = 104;
const GAP = 10;
const D = 250;
const T = 30;
/* How far the layers move apart. Must match --lift in app-drawing.css. */
const LIFT = 104;

/* Length of the piece after the last module, up to the break line. */
const STUB = 36;

const PITCH = W + GAP;
const MODULES = ["a", "b", "c", "d"] as const;
const END = MODULES.length * PITCH;

/* From the bottom up, which is also the order they are painted in. */
const LAYERS = [
  { id: "domain", name: "Domain", index: 0 },
  { id: "data", name: "Data Access", index: 1 },
  { id: "ui", name: "UI", index: 2 },
] as const;

type LayerId = (typeof LAYERS)[number]["id"];

const flat = (u: number, v: number, w: number, d: number, z: number) =>
  shape(pt(u, v, z), pt(u + w, v, z), pt(u + w, v + d, z), pt(u, v + d, z));

/* UI: a different screen layout on top of every module. */
const screens: [v: number, u: number, d: number, w: number][][] = [
  [
    [14, 12, 16, 80],
    [40, 12, 120, 22],
    [40, 44, 56, 48],
    [106, 44, 54, 48],
  ],
  [
    [14, 12, 16, 80],
    [40, 12, 66, 80],
    [116, 12, 44, 36],
    [116, 56, 44, 36],
  ],
  [
    [14, 12, 16, 80],
    [40, 12, 24, 80],
    [72, 12, 24, 80],
    [104, 12, 24, 80],
    [136, 12, 24, 80],
  ],
  [
    [14, 12, 16, 80],
    [40, 12, 120, 48],
    [40, 70, 34, 22],
    [83, 70, 34, 22],
    [126, 70, 34, 22],
  ],
];

const CellDetail = ({ layer, m }: { layer: LayerId; m: number }) => {
  const u = m * PITCH;
  if (layer === "ui")
    return screens[m].map(([v, du, d, w]) => (
      <path
        key={`${v}-${du}`}
        className="detail"
        d={flat(u + du, v, w, d, 3 * T)}
      />
    ));
  /* Data Access: rows and columns. */
  if (layer === "data")
    return (
      <path
        className="detail"
        d={[
          flat(u + 12, 14, 80, 146, 2 * T),
          ...[38, 62, 87, 111, 136].map((v) =>
            line(pt(u + 12, v, 2 * T), pt(u + 92, v, 2 * T))
          ),
          line(pt(u + 40, 14, 2 * T), pt(u + 40, 160, 2 * T)),
        ].join("")}
      />
    );
  /* Domain: section hatching, because everything rests on it. */
  const hatch = [];
  for (let x = 0; x + T <= W; x += 12.3)
    hatch.push(line(pt(u + x, D, 0), pt(u + x + T, D, T)));
  return <path className="detail" d={hatch.join("")} />;
};

const Cell = ({ layer, z, m }: { layer: LayerId; z: number; m: number }) => {
  const u = m * PITCH;
  const id = MODULES[m];
  return (
    <g className={`cell l-${layer} m-${id}`} data-pick={`module-${id}`}>
      <Block u={u} z={z} w={W} d={D} h={T} />
      <CellDetail layer={layer} m={m} />
      <text
        className="letter"
        transform={onTop(u + W / 2, D - 22, z + T)}
        textAnchor="middle"
      >
        {id.toUpperCase()}
      </text>
    </g>
  );
};

/* Dash-dot lines that show which corners meet when the layers close up. */
const Axes = ({ z }: { z: number }) => (
  <path
    className="axis exploded-only"
    d={[pt(0, D, z), pt(END + STUB, D, z)]
      .map(([x, y]) => line([x, y], [x, y - LIFT]))
      .join("")}
  />
);

const LABEL_X = 498;

/* Where each layer's label sits: a dot on the surface, a leader, a name. */
const anchor = (index: number): Point => pt(END - 24, 26, (index + 1) * T);
const labelY = (index: number) => anchor(index)[1] - 34;
/* The same, once the layers have moved apart. */
const explodedY = (index: number) => labelY(index) - (index - 1) * LIFT;

const LayerLabel = ({ index, name, id }: (typeof LAYERS)[number]) => {
  const [x, y] = anchor(index);
  const ly = labelY(index);
  return (
    <g className={`label l-${id}`} data-pick={`layer-${id}`}>
      <rect
        x={LABEL_X - 30}
        y={ly - 26}
        width={210}
        height={52}
        fill="transparent"
      />
      <g className="exploded-only with-label">
        <path
          className="leader"
          d={line([x, y], [x + 59, ly], [LABEL_X - 10, ly])}
        />
        <circle className="leader-dot" cx={x} cy={y} r={4} />
      </g>
      <path
        className="leader assembled-only"
        d={line(
          pt(END + STUB, 0, (index + 0.5) * T),
          [LABEL_X - 34, ly],
          [LABEL_X - 10, ly]
        )}
      />
      <text x={LABEL_X} y={ly + 10}>
        {name}
      </text>
    </g>
  );
};

const arrowHead = (x: number, y: number, dx: number, dy: number) =>
  shape(
    [x, y],
    [x - dx * 15 + dy * 5, y - dy * 15 + dx * 5],
    [x - dx * 15 - dy * 5, y - dy * 15 - dx * 5]
  );

const Dependencies = () => {
  const [domain, data, ui] = [0, 1, 2].map(explodedY);
  const x = LABEL_X + 18;
  const far = 704;
  return (
    <g className="dependencies exploded-only">
      <g className="dep from-ui to-data">
        <path d={line([x, ui + 24], [x, data - 34])} />
        <path className="head" d={arrowHead(x, data - 24, 0, 1)} />
      </g>
      <g className="dep from-data to-domain">
        <path d={line([x, data + 24], [x, domain - 34])} />
        <path className="head" d={arrowHead(x, domain - 24, 0, 1)} />
      </g>
      <g className="dep from-ui to-domain">
        <path
          d={line([LABEL_X + 50, ui], [far, ui], [far, domain], [652, domain])}
        />
        <path className="head" d={arrowHead(642, domain, -1, 0)} />
      </g>
    </g>
  );
};

const Dimensions = () => {
  const [leftX, topY] = pt(0, D, 3 * T);
  const top = topY - LIFT;
  const bottom = pt(0, D, 0)[1] + LIFT;
  const x = leftX - 34;
  const v = D + 46;
  /* Modules: arrow at the start, break at the end, as there can be more. */
  const start = pt(0, v);
  const end = pt(END + 34, v);
  return (
    <g className="dimensions exploded-only">
      <path
        d={[
          line([leftX - 8, top], [x - 8, top]),
          line([leftX - 8, bottom], [x - 8, bottom]),
          line([x, top], [x, bottom]),
        ].join("")}
      />
      <path className="head" d={arrowHead(x, top, 0, -1)} />
      <path className="head" d={arrowHead(x, bottom, 0, 1)} />
      <text
        transform={`translate(${x - 12} ${(top + bottom) / 2}) rotate(-90)`}
        textAnchor="middle"
      >
        3 layers
      </text>
      <g transform={`translate(0 ${LIFT})`}>
        <path
          d={[
            line(pt(0, D + 8), pt(0, v + 8)),
            line(start, pt(END + 6, v)),
            line(pt(END + 6, v), pt(END + 10, v - 9), pt(END + 18, v + 9), pt(END + 22, v)),
            line(pt(END + 22, v), end),
          ].join("")}
        />
        <path
          className="head"
          d={shape(start, pt(15, v - 5), pt(15, v + 5))}
        />
        <text transform={onTop(END / 2, v + 32)} textAnchor="middle">
          Feature modules
        </text>
      </g>
    </g>
  );
};

/* The ground: construction lines that carry the module spacing outwards. */
const Ground = () => {
  const lines = [];
  for (let i = -9; i <= 14; i++)
    lines.push(line(pt(i * PITCH - GAP / 2, -900), pt(i * PITCH - GAP / 2, 1150)));
  for (let i = -4; i <= 5; i++)
    lines.push(line(pt(-1100, i * D), pt(1700, i * D)));
  return (
    <g className="ground" mask="url(#ground-fade)">
      <path d={lines.join("")} transform={`translate(0 ${LIFT})`} />
    </g>
  );
};

const Svg = () => (
  <svg
    className="app-drawing-svg"
    viewBox="-292 -212 1012 742"
    role="img"
    aria-label="Isometric drawing of an app. Three stacked layers, UI on top, Data Access in the middle and Domain at the bottom, are cut from top to bottom into feature modules A, B, C, D and more. UI depends on Data Access and Domain. Data Access depends on Domain."
  >
    <defs>
      <radialGradient
        id="ground-gradient"
        gradientUnits="userSpaceOnUse"
        cx="130"
        cy="250"
        r="760"
      >
        <stop offset="0.35" stopColor="#fff" />
        <stop offset="1" stopColor="#000" />
      </radialGradient>
      <mask
        id="ground-fade"
        maskUnits="userSpaceOnUse"
        x="-1000"
        y="-700"
        width="2400"
        height="1900"
      >
        <rect
          x="-1000"
          y="-700"
          width="2400"
          height="1900"
          fill="url(#ground-gradient)"
        />
      </mask>
    </defs>
    <Ground />
    <Dimensions />
    <PickArea>
      {LAYERS.map(({ id, index }) => (
        <g key={id} className={`layer lift-${id}`}>
          {MODULES.map((_, m) => (
            <Cell key={m} layer={id} z={index * T} m={m} />
          ))}
          <BreakBlock
            className={`cell more l-${id}`}
            u={END}
            z={index * T}
            w={STUB}
            d={D}
            h={T}
          />
          {index < 2 && <Axes z={(index + 1) * T} />}
        </g>
      ))}
      {LAYERS.map((layer) => (
        <g key={layer.id} className={`lift-${layer.id}`}>
          <LayerLabel {...layer} />
        </g>
      ))}
    </PickArea>
    <Dependencies />
  </svg>
);

const Choice = ({
  name,
  value,
  note,
  children,
}: {
  name: string;
  value: string;
  note: string;
  children: string;
}) => (
  <label className="choice">
    <input
      type="radio"
      id={`${name}-${value}`}
      name={name}
      value={value}
      defaultChecked={value === "all"}
      aria-describedby={note}
    />
    <span>{children}</span>
  </label>
);

/**
 * The drawing and its controls. All states are CSS, driven by native form
 * controls, so it works before and without JavaScript.
 */
export const AppDrawing = () => (
  <figure className="app-drawing">
    <Svg />
    <figcaption>
      <div className="controls">
        <fieldset>
          <legend>Layer</legend>
          <Choice name="layer" value="all" note="note-all">
            All
          </Choice>
          <Choice name="layer" value="ui" note="note-ui">
            UI
          </Choice>
          <Choice name="layer" value="data" note="note-data">
            Data Access
          </Choice>
          <Choice name="layer" value="domain" note="note-domain">
            Domain
          </Choice>
        </fieldset>
        <fieldset>
          <legend>Module</legend>
          <Choice name="module" value="all" note="note-all">
            All
          </Choice>
          {MODULES.map((id) => (
            <Choice key={id} name="module" value={id} note="note-module">
              {id.toUpperCase()}
            </Choice>
          ))}
        </fieldset>
        <fieldset>
          <legend>View</legend>
          <label className="choice">
            <input type="checkbox" id="exploded" defaultChecked />
            <span>Exploded</span>
          </label>
        </fieldset>
      </div>
      <div className="notes">
        <p id="note-all">
          Three layers, cut into feature modules. Pick a layer or a module to
          isolate it.
        </p>
        <p id="note-ui">UI depends on Data Access and Domain.</p>
        <p id="note-data">Data Access depends on Domain.</p>
        <p id="note-domain">Domain depends on neither of the other layers.</p>
        <p id="note-module">A feature module cuts through the layers.</p>
      </div>
    </figcaption>
  </figure>
);
