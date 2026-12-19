import type { ScenePalette, SceneType } from "@/lib/types";
import { cn } from "@/lib/utils";

const dark = "#14100a";

export function Scene({
  scene,
  palette,
  className,
}: {
  scene: SceneType;
  palette: ScenePalette;
  className?: string;
}) {
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{
        background: `linear-gradient(180deg, ${palette.from} 0%, ${palette.via} 60%, ${palette.to} 130%)`,
      }}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden
      >
        <defs>
          <linearGradient id={`sky-${scene}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={palette.from} />
            <stop offset="55%" stopColor={palette.via} />
            <stop offset="100%" stopColor={palette.to} />
          </linearGradient>
          <radialGradient id={`glow-${scene}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={palette.accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="300" fill={`url(#sky-${scene})`} />

        {scene === "mountain" && <Mountain />}
        {scene === "beach" && <Beach accent={palette.accent} />}
        {scene === "city" && <City accent={palette.accent} />}
        {scene === "desert" && <Desert accent={palette.accent} />}
        {scene === "forest" && <Forest accent={palette.accent} />}
        {scene === "snow" && <Snow />}
        {scene === "island" && <Island accent={palette.accent} />}
      </svg>
    </div>
  );
}

function Sun({ cx, cy, r, accent, opacity = 1 }: { cx: number; cy: number; r: number; accent: string; opacity?: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r * 2.2} fill={accent} opacity={0.18 * opacity} />
      <circle cx={cx} cy={cy} r={r} fill={accent} opacity={0.95 * opacity} />
    </>
  );
}

function Mountain() {
  return (
    <>
      <circle cx="300" cy="95" r="52" fill="#ffffff" opacity="0.14" />
      <circle cx="300" cy="95" r="30" fill="#fde68a" opacity="0.85" />
      <polygon points="0,300 0,205 90,130 175,205 240,140 330,210 400,165 400,300" fill={dark} opacity="0.35" />
      <polygon points="0,300 0,245 110,165 215,250 300,155 400,235 400,300" fill={dark} opacity="0.62" />
      <polygon points="0,300 0,285 150,230 240,300" fill={dark} opacity="0.82" />
    </>
  );
}

function Snow() {
  return (
    <>
      <circle cx="120" cy="90" r="30" fill="#ffffff" opacity="0.9" />
      <polygon points="0,300 0,190 100,105 200,190 270,120 400,210 400,300" fill="#2a241c" opacity="0.5" />
      <polygon points="100,105 150,150 120,160 165,205 135,215 100,150" fill="#ffffff" opacity="0.85" />
      <polygon points="270,120 310,160 285,170 325,215 300,225 270,165" fill="#ffffff" opacity="0.85" />
      <polygon points="0,300 0,240 120,180 240,260 320,200 400,250 400,300" fill="#1b1711" opacity="0.7" />
      <polygon points="120,180 155,215 135,225 175,260 150,270 120,220" fill="#ffffff" opacity="0.8" />
    </>
  );
}

function Beach({ accent }: { accent: string }) {
  return (
    <>
      <Sun cx={285} cy={92} r={30} accent={accent} />
      <rect x="0" y="196" width="400" height="104" fill="#0e7490" opacity="0.55" />
      <rect x="250" y="196" width="50" height="4" fill="#ffffff" opacity="0.5" />
      <rect x="270" y="206" width="70" height="4" fill="#ffffff" opacity="0.35" />
      <rect x="250" y="218" width="30" height="4" fill="#ffffff" opacity="0.25" />
      <path d="M0,252 Q100,232 200,250 T400,244 L400,300 L0,300 Z" fill="#eab308" opacity="0.9" />
      <path d="M0,262 Q150,252 400,262 L400,300 L0,300 Z" fill={dark} opacity="0.4" />
    </>
  );
}

function Island({ accent }: { accent: string }) {
  return (
    <>
      <Sun cx={95} cy={80} r={26} accent={accent} />
      <path d="M0,210 Q200,180 400,210 L400,300 L0,300 Z" fill="#0891b2" opacity="0.5" />
      <path d="M0,230 Q200,205 400,230 L400,300 L0,300 Z" fill="#0e7490" opacity="0.65" />
      <ellipse cx="200" cy="270" rx="150" ry="46" fill={dark} opacity="0.85" />
      <path d="M150,268 Q175,220 178,180" stroke={dark} strokeWidth="5" fill="none" opacity="0.9" />
      <path d="M178,180 Q150,170 140,150 Q175,150 185,155 Q180,135 200,120 Q205,150 215,155 Q220,130 240,150 Q230,165 210,168 Q215,185 195,185 Q185,200 178,180 Z" fill={dark} opacity="0.95" />
      <path d="M235,270 Q270,235 272,205" stroke={dark} strokeWidth="4" fill="none" opacity="0.9" />
      <path d="M272,205 Q250,200 245,188 Q265,190 272,188 Q275,175 285,168 Q288,188 300,190 Q290,200 288,205 Q290,215 280,215 Z" fill={dark} opacity="0.95" />
    </>
  );
}

function City({ accent }: { accent: string }) {
  const buildings = [
    { x: 0, w: 34, h: 96 },
    { x: 36, w: 28, h: 130 },
    { x: 66, w: 40, h: 110 },
    { x: 108, w: 30, h: 150 },
    { x: 140, w: 26, h: 88 },
    { x: 168, w: 42, h: 122 },
    { x: 212, w: 30, h: 168 },
    { x: 244, w: 24, h: 100 },
    { x: 270, w: 44, h: 138 },
    { x: 316, w: 34, h: 118 },
    { x: 352, w: 48, h: 150 },
  ];
  return (
    <>
      <Sun cx={200} cy={84} r={26} accent={accent} opacity={0.9} />
      {buildings.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={300 - b.h} width={b.w} height={b.h} fill={dark} opacity={0.75} />
          {Array.from({ length: Math.floor(b.h / 26) }).map((_, r) =>
            Array.from({ length: Math.max(1, Math.floor(b.w / 14)) }).map((_, c) => (
              <rect
                key={`${r}-${c}`}
                x={b.x + 5 + c * 12}
                y={300 - b.h + 8 + r * 24}
                width="5"
                height="6"
                fill={accent}
                opacity={0.75}
              />
            )),
          )}
        </g>
      ))}
      <rect x="0" y="292" width="400" height="8" fill={dark} opacity="0.9" />
    </>
  );
}

function Desert({ accent }: { accent: string }) {
  return (
    <>
      <Sun cx={300} cy={88} r={36} accent={accent} />
      <path d="M0,238 Q120,180 260,232 T400,220 L400,300 L0,300 Z" fill="#b45309" opacity="0.5" />
      <path d="M0,266 Q160,215 300,262 T400,255 L400,300 L0,300 Z" fill={dark} opacity="0.7" />
      <path d="M0,288 Q200,255 400,288 L400,300 L0,300 Z" fill={dark} opacity="0.9" />
    </>
  );
}

function Forest({ accent }: { accent: string }) {
  const trees = [
    { x: 20, s: 1.2 },
    { x: 60, s: 1.5 },
    { x: 100, s: 1.1 },
    { x: 150, s: 1.6 },
    { x: 200, s: 1.2 },
    { x: 250, s: 1.5 },
    { x: 300, s: 1.1 },
    { x: 345, s: 1.4 },
  ];
  return (
    <>
      <Sun cx={200} cy={80} r={28} accent={accent} opacity={0.9} />
      <rect x="0" y="252" width="400" height="48" fill={dark} opacity="0.55" />
      {trees.map((t, i) => (
        <g key={i} transform={`translate(${t.x}, ${180 - (t.s - 1) * 30}) scale(${t.s})`}>
          <rect x="-4" y="120" width="8" height="40" fill={dark} opacity="0.85" />
          <polygon points="0,0 -34,130 34,130" fill={dark} opacity={i % 2 ? 0.7 : 0.85} />
        </g>
      ))}
      <rect x="0" y="286" width="400" height="14" fill={dark} opacity="0.9" />
    </>
  );
}
