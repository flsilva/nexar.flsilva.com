import { RAVIOLI_PATH } from "../ravioli-path";

/*
 * The drawing kit: every illustration on the site is made of these parts, with
 * the same ink, the same line weight and the same few flat colours.
 */

export const color = {
  ink: "#32102b",
  yolk: "#ffc529",
  butter: "#ffd65e",
  amber: "#f7b21b",
  crust: "#d9820f",
  flour: "#fff6e6",
  tomato: "#d8331b",
  basil: "#14804f",
  mortadella: "#ff9fb8",
  pistachio: "#cfe07a",
};

export const noodleTones = [color.yolk, color.butter, color.amber];

export function Noodle({
  d,
  tone = 0,
  width = 11.5,
  line = 3.75,
}: {
  d: string;
  tone?: number;
  width?: number;
  line?: number;
}) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={color.ink} strokeWidth={width + line * 2} />
      <path d={d} stroke={noodleTones[tone % 3]} strokeWidth={width} />
    </g>
  );
}

/** A wavy line, made of half waves of `half` units. */
export function wave(x: number, y: number, count: number, half: number, amp: number) {
  let d = `M${x} ${y}`;
  for (let i = 0; i < count; i++) {
    const from = x + i * half;
    const a = i % 2 ? amp : -amp;
    const start = i === 0 ? y : y - a;
    const c = half * 0.4;
    d += `C${from + c} ${start} ${from + half - c} ${y + a} ${from + half} ${y + a}`;
  }
  return d;
}

/** One sheet of lasagna seen from the side. */
export function Sheet({
  x,
  y,
  count,
  half = 24,
  amp = 4,
  width = 18,
}: {
  x: number;
  y: number;
  count: number;
  half?: number;
  amp?: number;
  width?: number;
}) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={wave(x, y, count, half, amp)} stroke={color.ink} strokeWidth={width + 8} />
      <path d={wave(x, y, count, half, amp)} stroke={color.amber} strokeWidth={width} />
      <path
        d={wave(x, y - width * 0.22, count, half, amp)}
        stroke={color.butter}
        strokeWidth={width * 0.4}
      />
    </g>
  );
}

export function Raviolo({
  x,
  y,
  size,
  rotate = 0,
  fill = color.yolk,
  pillow = color.butter,
  line = 4,
}: {
  x: number;
  y: number;
  size: number;
  rotate?: number;
  fill?: string;
  pillow?: string;
  line?: number;
}) {
  const scale = size / 64;
  const stroke = (line * 2) / scale;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate} 32 32)`}>
      <path d={RAVIOLI_PATH} fill={color.ink} stroke={color.ink} strokeWidth={stroke} />
      <path d={RAVIOLI_PATH} fill={fill} />
      <rect
        x="15"
        y="15"
        width="34"
        height="34"
        rx="11"
        fill={pillow}
        stroke={color.ink}
        strokeWidth={stroke / 2}
      />
      <path
        d="M22 31C22 25 25 22 31 22"
        fill="none"
        stroke={color.flour}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </g>
  );
}

export function Leaf({ transform }: { transform?: string }) {
  return (
    <g transform={transform} strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M0 0C10-26 44-38 78-16C62 12 24 22 0 0Z"
        fill={color.basil}
        stroke={color.ink}
        strokeWidth="5"
      />
      <path
        d="M-10 6C10-4 34-12 58-14M22-7L30-20M36-11L46-22M26-7L40 3"
        fill="none"
        stroke={color.ink}
        strokeWidth="3.5"
      />
    </g>
  );
}

/** A fork pointing down, with the tips of its tines at 0,0. */
export function Fork({ transform, handle = 200 }: { transform?: string; handle?: number }) {
  const parts = (extra: number, stroke: string) => (
    <g fill={stroke} stroke={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path fill="none" strokeWidth={7 + extra} d="M-24-4V-56M-8-4V-56M8-4V-56M24-4V-56" />
      <path
        strokeWidth={7 + extra}
        d="M-24-54C-24-76-12-88-4-100H4C12-88 24-76 24-54Z"
      />
      <path fill="none" strokeWidth={11 + extra} d={`M0-100V${-100 - handle}`} />
      <path
        fill="none"
        strokeWidth={19 + extra}
        d={`M0 ${-100 - handle * 0.55}V${-100 - handle}`}
      />
    </g>
  );
  return (
    <g transform={transform}>
      {parts(8, color.ink)}
      {parts(0, color.flour)}
    </g>
  );
}
