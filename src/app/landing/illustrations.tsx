import { Fork, Leaf, Noodle, Raviolo, Sheet, color } from "./pasta";

type SvgProps = { className?: string };

const line = { stroke: color.ink, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** Modular: identical, self-contained parcels, one of them lifted out. */
export const RavioliDrawing = ({ className }: SvgProps) => (
  <svg viewBox="0 0 320 260" className={className} aria-hidden="true">
    <Raviolo x={22} y={140} size={92} />
    <Raviolo x={118} y={140} size={92} />
    <Raviolo x={22} y={44} size={92} />
    <Raviolo x={118} y={44} size={92} fill={color.mortadella} pillow="#ffc3d2" />
    <Raviolo x={214} y={140} size={92} fill={color.pistachio} pillow="#e2efa6" />
    <Raviolo x={218} y={22} size={92} rotate={14} />
  </svg>
);

/** Layered: a slice of lasagna on its way to the plate. */
export const LasagnaDrawing = ({ className }: SvgProps) => (
  <svg viewBox="0 0 320 260" className={className} aria-hidden="true">
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M244 222C286 222 284 190 296 152" stroke={color.ink} strokeWidth="19" />
      <path d="M296 152L310 106" stroke={color.ink} strokeWidth="33" />
      <path d="M244 222C286 222 284 190 296 152" stroke={color.flour} strokeWidth="9" />
      <path d="M296 152L310 106" stroke={color.pistachio} strokeWidth="23" />
    </g>
    <path d="M14 220H262L252 234H34C24 234 16 230 14 220Z" fill={color.flour} {...line} />
    <rect x="36" y="78" width="196" height="50" fill={color.basil} {...line} />
    <rect x="36" y="142" width="196" height="50" fill={color.flour} {...line} />
    <Sheet x={36} y={74} count={8} half={24.5} />
    <Sheet x={36} y={138} count={8} half={24.5} />
    <Sheet x={36} y={202} count={8} half={24.5} />
    <path
      d="M24 66C22 44 38 38 60 38C110 30 160 36 206 34C236 34 248 44 246 64C245 80 242 104 230 104C216 104 220 80 206 78C188 76 176 82 156 78C130 74 110 82 92 80C76 78 78 122 64 122C48 122 54 84 42 82C32 80 25 76 24 66Z"
      fill={color.butter}
      {...line}
    />
    <path d="M48 54C70 48 90 50 112 48" fill="none" stroke={color.flour} strokeWidth="7" strokeLinecap="round" />
    <ellipse cx="176" cy="58" rx="16" ry="6" fill={color.crust} />
    <Leaf transform="translate(112 38) rotate(-12) scale(.8)" />
  </svg>
);

/** Monolithic: everything baked together in one dish. */
export const DishDrawing = ({ className }: SvgProps) => (
  <svg viewBox="0 0 320 260" className={className} aria-hidden="true">
    <rect x="6" y="100" width="308" height="66" rx="24" fill={color.mortadella} {...line} />
    <rect x="28" y="34" width="264" height="198" rx="36" fill={color.mortadella} {...line} />
    <path d="M46 78C46 60 56 52 74 52" fill="none" stroke={color.flour} strokeWidth="6" strokeLinecap="round" />
    <rect x="52" y="58" width="216" height="150" rx="20" fill={color.yolk} {...line} />
    <g fill={color.crust}>
      <ellipse cx="86" cy="82" rx="13" ry="7" />
      <ellipse cx="228" cy="106" rx="15" ry="8" />
      <ellipse cx="150" cy="182" rx="14" ry="7" />
      <ellipse cx="102" cy="152" rx="7" ry="5" />
      <ellipse cx="244" cy="152" rx="8" ry="5" />
    </g>
    <path d="M124 60V206M196 60V206M54 133H266" fill="none" {...line} strokeWidth="4.5" />
    <Leaf transform="translate(142 104) rotate(-8) scale(.62)" />
    <Leaf transform="translate(208 190) rotate(-8) scale(.62)" />
    <Leaf transform="translate(66 182) rotate(-8) scale(.62)" />
  </svg>
);

const Penna = ({ transform }: { transform: string }) => (
  <g transform={transform}>
    <path d="M4 0H92L120 38H32Z" fill={color.yolk} {...line} />
    <path d="M23 10H92M31 20H100M38 29H106" fill="none" stroke={color.crust} strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="18" cy="19" rx="8" ry="22" transform="rotate(-36 18 19)" fill={color.crust} {...line} strokeWidth="4.5" />
  </g>
);

/** Faster: penne at full speed. */
export const PenneDrawing = ({ className }: SvgProps) => (
  <svg viewBox="0 0 280 180" className={className} aria-hidden="true">
    <path
      d="M-6 60H62M-6 84H40M30 134H92M10 156H78"
      fill="none"
      stroke={color.tomato}
      strokeWidth="7"
      strokeLinecap="round"
    />
    <Penna transform="translate(76 44) rotate(-8)" />
    <Penna transform="translate(110 112) rotate(-8)" />
    <Penna transform="translate(206 14) rotate(-8)" />
  </svg>
);

/** Scalable: dozens of modules, still in rows. */
export const RavioliSheetDrawing = ({ className }: SvgProps) => (
  <svg viewBox="0 0 280 180" overflow="visible" className={className} aria-hidden="true">
    {Array.from({ length: 84 }, (_, i) => {
      const column = i % 7;
      const row = Math.floor(i / 7) - 4;
      const special = i % 19 === 9 ? 1 : i % 23 === 12 ? 2 : 0;
      return (
        <Raviolo
          key={i}
          x={-17 + column * 45}
          y={-9 + row * 45}
          size={43}
          line={2.75}
          fill={[color.yolk, color.mortadella, color.pistachio][special]}
          pillow={[color.butter, "#ffc3d2", "#e2efa6"][special]}
        />
      );
    })}
  </svg>
);

/** Collaboration: two forks, one strand. */
export const SharedStrandDrawing = ({ className }: SvgProps) => (
  <svg viewBox="0 0 280 180" overflow="visible" className={className} aria-hidden="true">
    <Fork transform="translate(72 142) rotate(7) scale(.95)" handle={260} />
    <Fork transform="translate(208 142) rotate(-7) scale(.95)" handle={260} />
    <Noodle d="M44 84C28 96 30 112 46 116C100 178 180 178 234 116C250 112 252 96 236 84" tone={1} width={9} />
    {[72, 208].map((x) => (
      <g key={x}>
        <Noodle d={`M${x - 32} 78C${x - 16} 92 ${x + 16} 92 ${x + 32} 76`} tone={2} width={9} />
        <Noodle d={`M${x - 36} 92C${x - 18} 108 ${x + 18} 104 ${x + 36} 90`} tone={0} width={9} />
        <Noodle d={`M${x - 32} 106C${x - 14} 120 ${x + 14} 122 ${x + 32} 104`} tone={1} width={9} />
      </g>
    ))}
  </svg>
);

/** Less overhead: a stamp that already knows the shape. */
export const StampDrawing = ({ className }: SvgProps) => (
  <svg viewBox="0 0 280 180" overflow="visible" className={className} aria-hidden="true">
    <Raviolo x={180} y={84} size={78} rotate={8} />
    {[14, 101, 188].map((x) =>
      [192, 279, 366].map((y) => <Raviolo key={x + y * 9} x={x} y={y} size={78} />),
    )}
    <g transform="translate(4 4) rotate(-9 90 90)">
      <path
        d="M90 0C114 0 124 15 119 32C115 45 104 50 104 62V80H76V62C76 50 65 45 61 32C56 15 66 0 90 0Z"
        fill={color.tomato}
        {...line}
      />
      <path d="M75 20C77 15 81 12 87 12" fill="none" stroke={color.flour} strokeWidth="5" strokeLinecap="round" />
      <path
        d="M40 98H140V148a10 10 0 0 1-20 0a10 10 0 0 1-20 0a10 10 0 0 1-20 0a10 10 0 0 1-20 0a10 10 0 0 1-20 0Z"
        fill={color.flour}
        {...line}
      />
      <path d="M60 116V146M80 116V146M100 116V146M120 116V146" stroke={color.ink} strokeWidth="4" strokeLinecap="round" />
      <rect x="30" y="78" width="120" height="24" rx="9" fill={color.mortadella} {...line} />
    </g>
  </svg>
);

/** The last forkful of spaghetti, leaving. */
export const TwirlDrawing = ({ className }: SvgProps) => {
  const turns = Array.from({ length: 9 }, (_, i) => {
    const y = 236 + i * 25;
    const half = 142 * Math.sqrt(1 - ((i - 3.6) / 6.1) ** 2);
    const lean = i % 2 ? 7 : -5;
    return `M${(210 - half).toFixed(1)} ${y - 12 + lean}C${(210 - half * 0.62).toFixed(1)} ${y + 24 + lean} ${(210 + half * 0.62).toFixed(1)} ${y + 24 - lean} ${(210 + half).toFixed(1)} ${y - 12 - lean}`;
  });
  return (
    <svg viewBox="0 0 420 600" overflow="visible" className={className} aria-hidden="true">
      {/* Side by side with the text, the handle reaches up out of the section */}
      <g className="fork-long">
        <Fork transform="translate(210 522) scale(1.72)" handle={420} />
      </g>
      <g className="fork-short">
        <Fork transform="translate(210 522) scale(1.72)" handle={185} />
      </g>
      <path
        d="M84 226C120 192 300 192 336 226C372 262 366 362 322 412C288 456 132 456 98 412C54 362 48 262 84 226Z"
        fill={color.crust}
        {...line}
      />
      <Noodle d="M318 392C372 420 384 468 344 500C316 522 330 560 372 556" tone={1} width={16} line={4.5} />
      {turns.map((d, i) => (
        <Noodle key={i} d={d} tone={i} width={18} line={4.5} />
      ))}
      <Noodle d="M92 300C40 330 30 384 62 414C88 438 66 478 40 470" tone={2} width={16} line={4.5} />
    </svg>
  );
};

/** One long, perfectly straight strand. */
export const StraightStrand = ({ className }: SvgProps) => (
  <svg viewBox="0 0 100 20" preserveAspectRatio="none" className={className} aria-hidden="true">
    <path d="M0 10H100" stroke={color.ink} strokeWidth="20" />
    <path d="M0 10H100" stroke={color.yolk} strokeWidth="12" />
    <path d="M0 7H100" stroke={color.butter} strokeWidth="4" />
  </svg>
);

/** A loose strand that underlines the word it belongs to. */
export const LooseStrand = ({ className }: SvgProps) => (
  <svg viewBox="0 0 400 60" className={className} aria-hidden="true">
    <Noodle
      d="M10 34C40 14 70 18 96 32C124 48 148 46 142 28C136 12 112 24 124 42C140 62 200 20 236 24C270 28 296 52 290 30C284 12 262 26 276 42C296 60 350 34 390 20"
      width={9}
      line={3.5}
    />
  </svg>
);

/** 404, written by hand, in spaghetti. */
export const NotFoundDrawing = ({ className }: SvgProps) => (
  <svg viewBox="0 0 690 300" className={className} aria-hidden="true">
    <ellipse cx="340" cy="262" rx="310" ry="26" fill={color.ink} opacity=".16" />
    <Noodle d="M122 44C92 84 54 130 32 170C78 178 136 170 192 164" tone={2} width={22} line={5} />
    <Noodle d="M140 94C136 150 132 204 136 252" tone={2} width={22} line={5} />
    <Noodle d="M352 74C338 48 312 40 288 50C248 68 236 120 240 164C246 222 276 256 322 252C382 246 402 190 396 136C390 84 356 44 300 50C276 53 262 40 272 24" tone={0} width={22} line={5} />
    <g transform="translate(24 0)">
      <Noodle d="M526 92C522 150 518 204 522 252" tone={1} width={22} line={5} />
      <Noodle d="M508 46C472 96 442 134 424 168C468 176 526 168 576 158C612 150 620 184 596 196C572 206 560 180 584 170C612 160 640 176 660 190" tone={1} width={22} line={5} />
    </g>
  </svg>
);

