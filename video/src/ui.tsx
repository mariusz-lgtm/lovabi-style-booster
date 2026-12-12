import React from "react";
import { Easing, interpolate } from "remotion";
import wordsRaw from "./words.json";

export const C = {
  bg: "#0A0F1D",
  bg2: "#121a30",
  man: "#FFFFFF",
  woman: "#E63956",
  womanDim: "#5a1f2e",
  accent: "#FFD166",
  muted: "#7d8597",
  line: "#273049",
  dead: "#2a3146",
};
export const FONT = "'Inter Display', 'Inter', sans-serif";
export const MONO = "'DejaVu Sans Mono', monospace";

export type Word = { t: string; s: number; e: number };
export const WORDS = wordsRaw as Word[];
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9-']/g, "");

/** Builds a lookup: start time (s) of the first word matching `text` at or after `after`. */
export const makeW = (words: Word[]) => (text: string, after = 0): number => {
  const n = norm(text);
  const w = words.find((x) => x.s >= after - 0.01 && norm(x.t) === n);
  if (!w) throw new Error(`word not found: ${text} after ${after}`);
  return w.s;
};

/** Lookup for the Man vs Woman voiceover (kept for that composition). */
export const W = makeW(WORDS);

const ease = Easing.bezier(0.16, 1, 0.3, 1);
/** 0→1 progress from `start` over `dur` seconds. */
export const prog = (t: number, start: number, dur = 0.6) =>
  interpolate(t, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

/** Pop: overshooting scale 0→1. */
export const pop = (t: number, start: number, dur = 0.45) => {
  const p = interpolate(t, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return p === 0 ? 0 : interpolate(p, [0, 0.6, 1], [0.4, 1.12, 1]);
};

export const fmt = (v: number, decimals = 0, prefix = "", suffix = "") =>
  prefix + v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;

export const Counter: React.FC<{ t: number; start: number; to: number; decimals?: number; prefix?: string; suffix?: string; dur?: number; style?: React.CSSProperties }> = ({ t, start, to, decimals = 0, prefix = "", suffix = "", dur = 1, style }) => {
  const v = to * prog(t, start, dur);
  return <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>{fmt(v, decimals, prefix, suffix)}</span>;
};

/** Pictograms (viewBox 100x200). */
export const ManIcon: React.FC<{ color: string; size?: number; style?: React.CSSProperties }> = ({ color, size = 200, style }) => (
  <svg width={size / 2} height={size} viewBox="0 0 100 200" style={style}>
    <circle cx="50" cy="22" r="20" fill={color} />
    <rect x="18" y="50" width="64" height="72" rx="14" fill={color} />
    <rect x="28" y="110" width="19" height="86" rx="8" fill={color} />
    <rect x="53" y="110" width="19" height="86" rx="8" fill={color} />
  </svg>
);
export const WomanIcon: React.FC<{ color: string; size?: number; style?: React.CSSProperties }> = ({ color, size = 200, style }) => (
  <svg width={size / 2} height={size} viewBox="0 0 100 200" style={style}>
    <circle cx="50" cy="22" r="20" fill={color} />
    <path d="M36 50 H64 Q72 50 75 60 L94 132 H6 L25 60 Q28 50 36 50 Z" fill={color} />
    <rect x="31" y="126" width="16" height="70" rx="7" fill={color} />
    <rect x="53" y="126" width="16" height="70" rx="7" fill={color} />
  </svg>
);

export const UsFlag: React.FC<{ w?: number }> = ({ w = 120 }) => {
  const h = w * 0.526;
  return (
    <svg width={w} height={h} viewBox="0 0 190 100" style={{ borderRadius: 4, boxShadow: "0 6px 24px rgba(0,0,0,.4)" }}>
      {Array.from({ length: 13 }).map((_, i) => (
        <rect key={i} x="0" y={(i * 100) / 13} width="190" height={100 / 13 + 0.3} fill={i % 2 ? "#fff" : "#B22234"} />
      ))}
      <rect x="0" y="0" width="76" height={(7 * 100) / 13} fill="#3C3B6E" />
      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 6 }).map((_, c) => <circle key={`${r}-${c}`} cx={7 + c * 12.4} cy={6 + r * 10.5} r="2.2" fill="#fff" />)
      )}
    </svg>
  );
};

export const Tag: React.FC<{ children: React.ReactNode; scale?: number; color?: string; style?: React.CSSProperties }> = ({ children, scale = 1, color = C.accent, style }) => (
  <div
    style={{
      display: "inline-block",
      padding: "14px 28px",
      border: `3px dashed ${color}`,
      color,
      fontFamily: FONT,
      fontWeight: 800,
      fontSize: 44,
      letterSpacing: 2,
      borderRadius: 14,
      transform: `scale(${scale})`,
      opacity: scale > 0 ? 1 : 0,
      background: "rgba(255,209,102,0.06)",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Label: React.FC<{ children: React.ReactNode; color?: string; size?: number; style?: React.CSSProperties }> = ({ children, color = C.muted, size = 30, style }) => (
  <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: size, letterSpacing: 4, textTransform: "uppercase", color, ...style }}>{children}</div>
);
