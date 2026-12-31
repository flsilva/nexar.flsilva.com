import { Leaf, Noodle, color } from "./pasta";
import { mix, step, strandIndexes, strandPath } from "./pasta-geometry";

/*
 * The three layers of a Nexar app. In the tangle they are chunks lost in the
 * spaghetti; sorted, each one fills its own level of the lasagna.
 */
const LAYERS = [
  { name: "UI", fill: color.tomato, text: color.flour, x: 212, y: 268, w: 104, h: 74, tilt: -13, level: 214 },
  { name: "Data access", fill: color.flour, text: color.ink, x: 474, y: 326, w: 182, h: 62, tilt: 9, level: 310 },
  { name: "Domain", fill: color.basil, text: color.flour, x: 286, y: 372, w: 142, h: 62, tilt: -7, level: 406 },
];

const SLAB = { x: 98, center: 360, width: 524 };

/** The whole scene at a moment between 0 (spaghetti) and 1 (lasagna). */
export function PastaScene({ t, className, label }: { t: number; className?: string; label: string }) {
  const mound = 1 - step(t, 0, 0.3);
  const cheese = step(t, 0.72, 1);

  return (
    <svg viewBox="0 0 720 580" className={className} role="img" aria-label={label}>
      <ellipse cx="360" cy="508" rx="338" ry="62" fill={color.ink} opacity=".22" />
      <ellipse cx="360" cy="492" rx="336" ry="62" fill={color.flour} stroke={color.ink} strokeWidth="6" />
      <ellipse cx="360" cy="486" rx="262" ry="40" fill="#f6dcd2" stroke={color.ink} strokeWidth="4" />

      {mound > 0.01 && (
        <path
          d="M140 452C120 330 214 180 360 172C506 180 600 330 580 452C520 468 200 468 140 452Z"
          fill={color.crust}
          opacity={mound.toFixed(2)}
        />
      )}

      {LAYERS.map((layer, i) => {
        const k = step(t, 0.42 + i * 0.05, 0.8 + i * 0.05);
        return (
          k > 0 && (
            <rect
              key={layer.name}
              x={SLAB.center - (SLAB.width / 2) * k}
              y={layer.level - 48}
              width={SLAB.width * k}
              height="96"
              fill={layer.fill}
              stroke={color.ink}
              strokeWidth="5"
            />
          )
        );
      })}

      {strandIndexes.slice(0, 10).map((i) => (
        <Noodle key={i} d={strandPath(i, t)} tone={i} />
      ))}

      {LAYERS.map((layer, i) => {
        const k = step(t, 0.34 + i * 0.05, 0.8 + i * 0.05);
        const w = mix(layer.w, SLAB.width - 8, k);
        const h = mix(layer.h, 38, k);
        return (
          <g
            key={layer.name}
            transform={`translate(${mix(layer.x, SLAB.center, k).toFixed(1)} ${mix(layer.y, layer.level, k).toFixed(1)}) rotate(${mix(layer.tilt, 0, k).toFixed(1)})`}
          >
            <rect
              x={-w / 2}
              y={-h / 2}
              width={w}
              height={h}
              rx={mix(layer.h * 0.42, 4, k)}
              fill={layer.fill}
              stroke={color.ink}
              strokeWidth={5 * (1 - k)}
            />
            <text
              y="9.5"
              textAnchor="middle"
              fontSize="29"
              fill={layer.text}
              className="font-display"
            >
              {layer.name}
            </text>
          </g>
        );
      })}

      {strandIndexes.slice(10).map((i) => (
        <Noodle key={i} d={strandPath(i, t)} tone={i} />
      ))}

      {cheese > 0 && (
        <g opacity={Math.min(1, cheese * 3)} transform={`translate(0 ${((1 - cheese) * -46).toFixed(1)})`}>
          <path
            d="M82 156C78 122 104 112 140 114C220 104 300 112 366 108C440 104 520 112 584 112C622 112 642 124 638 158C637 178 634 214 618 214C600 214 604 186 588 184C570 182 566 196 548 194C530 192 530 176 510 176C470 176 462 184 430 180C400 177 380 172 340 178C300 184 262 172 226 178C206 182 210 236 190 236C170 236 176 186 156 184C138 182 140 200 122 200C98 200 85 180 82 156Z"
            fill={color.butter}
            stroke={color.ink}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M112 136C150 128 200 130 240 126M470 128C510 128 552 130 590 132"
            fill="none"
            stroke={color.flour}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <g fill={color.crust}>
            <ellipse cx="272" cy="146" rx="24" ry="8" />
            <ellipse cx="500" cy="152" rx="18" ry="6" />
            <ellipse cx="168" cy="156" rx="12" ry="5" />
            <ellipse cx="418" cy="140" rx="10" ry="4" />
          </g>
        </g>
      )}

      <g transform={`translate(${mix(352, 344, t).toFixed(1)} ${mix(166, 124, step(t, 0.3, 0.8)).toFixed(1)})`}>
        <Leaf transform="rotate(-14)" />
        <Leaf transform="translate(4 2) scale(-.86 .86) rotate(-20)" />
      </g>
    </svg>
  );
}
