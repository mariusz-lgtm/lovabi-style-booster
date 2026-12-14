import React from "react";
import { AbsoluteFill } from "remotion";
import { Mark } from "../brand/Brand";
import { C, FONT, MONO } from "../ui";
import raw from "./data.json";
import raw2 from "./series2.json";

type Pt = [string | number, number];
type Series = { name: string; color: "white" | "red"; prefix?: string; suffix?: string; decimals?: number; data: Pt[] };
export type Spec = {
  id: string; type: string; title?: string[]; sub?: string; callout?: string; source?: string;
  data?: Pt[]; prefix?: string; suffix?: string; unit?: string; decimals?: number; peak?: string; last?: boolean; compact?: boolean;
  series?: Series[]; marks?: number[]; base?: number;
  cat?: string; post?: string; legend?: string[]; rows?: any[]; highlight?: string; values?: Record<string, number>; scale?: string; prefix2?: string;
};
export const SPECS = (raw as unknown as Spec[]).filter((s) => s.type !== "pairs");
export const SPECS2 = raw2 as unknown as Spec[];
const ALL = [...SPECS, ...SPECS2];

const col = (c: string) => (c === "red" ? C.woman : C.man);
const W = 1080, PAD = 80, CW = W - PAD * 2;

const fmtV = (v: number, s: { prefix?: string; suffix?: string; unit?: string; decimals?: number; compact?: boolean }) => {
  let n = s.compact && v >= 1000 ? `${Math.round(v / 1000)}K` : v.toLocaleString("en-US", { minimumFractionDigits: s.decimals ?? 0, maximumFractionDigits: s.decimals ?? 0 });
  return `${s.prefix ?? ""}${n}${s.suffix ?? ""}${s.unit ? ` ${s.unit}` : ""}`;
};

export const Shell: React.FC<{ spec: Spec; children: React.ReactNode }> = ({ spec, children }) => {
  const [a, hl, b] = spec.title ?? ["", "", ""];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, ${C.bg2} 0%, ${C.bg} 70%)`, padding: `70px ${PAD}px`, fontFamily: FONT }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <Mark size={56} withBg={false} />
        <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: 6, color: C.muted }}>AMERICA BY THE NUMBERS</div>
      </div>
      <div style={{ marginTop: 46, fontWeight: 900, fontSize: 62, lineHeight: 1.08, color: C.man }}>
        {a}<span style={{ color: C.accent }}>{hl}</span>{b}
      </div>
      {spec.sub && <div style={{ marginTop: 16, fontWeight: 600, fontSize: 30, color: C.muted, lineHeight: 1.3 }}>{spec.sub}</div>}
      {children}
      {spec.callout && (
        <div style={{ position: "absolute", left: PAD, right: PAD, bottom: 150, border: `3px dashed ${C.accent}`, borderRadius: 14, padding: "16px 22px", color: C.accent, fontWeight: 800, fontSize: 28, lineHeight: 1.25 }}>
          {spec.callout}
        </div>
      )}
      <div style={{ position: "absolute", left: PAD, right: PAD, bottom: 48, fontSize: 18, color: C.muted, lineHeight: 1.4 }}>Source: {spec.source}</div>
    </AbsoluteFill>
  );
};

// Two bars per row (A vs B).
const Pairs: React.FC<{ spec: Spec }> = ({ spec }) => {
  const rows = spec.rows!;
  const max = Math.max(...rows.flatMap((r) => [r.a, r.b]));
  const BW = 440, rowGap = rows.length > 4 ? 22 : 34;
  return (
    <div style={{ position: "absolute", left: PAD, right: PAD, top: 540 }}>
      <div style={{ display: "flex", gap: 28, marginBottom: 26 }}>
        {[C.man, C.woman].map((c, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 26, height: 26, borderRadius: 6, background: c }} />
            <div style={{ fontWeight: 800, fontSize: 26, color: C.man, letterSpacing: 2 }}>{spec.legend![i]}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: rowGap }}>
        {rows.map((r) => (
          <div key={r.label} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 270 }}>
              <div style={{ fontWeight: 800, fontSize: 32, color: C.man, lineHeight: 1.05 }}>{r.label}</div>
              {r.unit && <div style={{ fontWeight: 600, fontSize: 20, color: C.muted, marginTop: 4 }}>{r.unit}</div>}
            </div>
            <div>
              {[[r.a, C.man], [r.b, C.woman]].map(([v, c], i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, height: 36 }}>
                  <div style={{ width: Math.max(4, ((v as number) / max) * BW), height: 26, background: c as string, borderRadius: 6 }} />
                  <div style={{ fontWeight: 900, fontSize: 30, color: c as string }}>{fmtV(v as number, spec)}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Horizontal ranking bars.
const HBars: React.FC<{ spec: Spec }> = ({ spec }) => {
  const rows = spec.rows!;
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <div style={{ position: "absolute", left: PAD, right: PAD, top: 530, display: "flex", flexDirection: "column", gap: 22 }}>
      {rows.map((r) => {
        const c = r.label === spec.highlight ? C.woman : C.man;
        return (
          <div key={r.label}>
            <div style={{ fontWeight: 800, fontSize: 30, color: c, marginBottom: 8 }}>{r.label}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: (r.value / max) * 700, height: 34, background: c, borderRadius: 6 }} />
              <div style={{ fontWeight: 900, fontSize: 36, color: c }}>{fmtV(r.value, spec)}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// U.S. tile-grid map.
const GRID: Record<string, [number, number]> = {
  AK: [0, 0], ME: [10, 0], WI: [5, 1], VT: [9, 1], NH: [10, 1],
  WA: [0, 2], ID: [1, 2], MT: [2, 2], ND: [3, 2], MN: [4, 2], IL: [5, 2], MI: [6, 2], NY: [8, 2], MA: [9, 2],
  OR: [0, 3], NV: [1, 3], WY: [2, 3], SD: [3, 3], IA: [4, 3], IN: [5, 3], OH: [6, 3], PA: [7, 3], NJ: [8, 3], CT: [9, 3], RI: [10, 3],
  CA: [0, 4], UT: [1, 4], CO: [2, 4], NE: [3, 4], MO: [4, 4], KY: [5, 4], WV: [6, 4], VA: [7, 4], MD: [8, 4], DE: [9, 4],
  AZ: [1, 5], NM: [2, 5], KS: [3, 5], AR: [4, 5], TN: [5, 5], NC: [6, 5], SC: [7, 5], DC: [8, 5],
  OK: [3, 6], LA: [4, 6], MS: [5, 6], AL: [6, 6], GA: [7, 6],
  HI: [0, 7], TX: [3, 7], FL: [8, 7],
};
const mixC = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(",")})`;
};
const TileMap: React.FC<{ spec: Spec }> = ({ spec }) => {
  const vals = spec.values!;
  const arr = Object.values(vals);
  const lo = Math.min(...arr), hi = Math.max(...arr), amax = Math.max(...arr.map(Math.abs));
  const BASE = "#1c2645", NEG = "#9db4e0";
  const color = (v: number | undefined) => {
    if (v === undefined) return "#141a2e";
    if (spec.scale === "diverging") return v < 0 ? mixC(BASE, NEG, Math.min(1, -v / amax)) : mixC(BASE, C.woman, Math.min(1, v / amax));
    return mixC(BASE, C.woman, (v - lo) / (hi - lo));
  };
  const T = 74, G = 6, left = (CW - (11 * T + 10 * G)) / 2;
  const fmtS = (v: number) => (spec.scale === "diverging" && v > 0 ? "+" : "") + fmtV(v, spec);
  return (
    <div style={{ position: "absolute", left: PAD, top: 450, width: CW, height: 8 * (T + G) }}>
      {Object.entries(GRID).map(([st, [c, r]]) => {
        const v = vals[st];
        return (
          <div key={st} style={{ position: "absolute", left: left + c * (T + G), top: r * (T + G), width: T, height: T, borderRadius: 10, background: color(v), border: `1px solid ${C.line}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontWeight: 900, fontSize: 23, color: C.man, lineHeight: 1 }}>{st}</div>
            <div style={{ fontWeight: 700, fontSize: 17, color: C.man, opacity: 0.9, marginTop: 3 }}>{v === undefined ? "n/a" : fmtS(v)}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: left + 2 * (T + G), top: 18, width: 6 * (T + G) - G }}>
        <div style={{ height: 16, borderRadius: 8, background: spec.scale === "diverging" ? `linear-gradient(90deg, ${NEG}, ${BASE}, ${C.woman})` : `linear-gradient(90deg, ${BASE}, ${C.woman})` }} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontWeight: 700, fontSize: 20, color: C.muted }}>
          <span>{fmtS(spec.scale === "diverging" ? -amax : lo)}</span>
          {spec.scale === "diverging" && <span>0</span>}
          <span>{fmtS(spec.scale === "diverging" ? amax : hi)}</span>
        </div>
      </div>
    </div>
  );
};

// Name list: rank then vs now.
const Names: React.FC<{ spec: Spec }> = ({ spec }) => (
  <div style={{ position: "absolute", left: PAD, right: PAD, top: 560 }}>
    <div style={{ display: "flex", fontWeight: 800, fontSize: 24, color: C.muted, letterSpacing: 3, marginBottom: 18 }}>
      <div style={{ width: 130 }}>1975</div><div style={{ flex: 1 }}>NAME</div><div style={{ width: 200, textAlign: "right" }}>2025 RANK</div>
    </div>
    {spec.rows!.map((r) => (
      <div key={r.name} style={{ display: "flex", alignItems: "center", height: 98, borderTop: `2px solid ${C.line}` }}>
        <div style={{ width: 130, fontWeight: 900, fontSize: 44, color: C.man }}>#{r.then}</div>
        <div style={{ flex: 1, fontWeight: 900, fontSize: 52, color: C.man }}>{r.name}</div>
        <div style={{ width: 200, textAlign: "right", fontWeight: 900, fontSize: 52, color: C.woman }}>#{r.now.toLocaleString("en-US")}</div>
      </div>
    ))}
  </div>
);

// Vertical bars. Chart area spans y ≈ 520–1110.
const Bars: React.FC<{ spec: Spec }> = ({ spec }) => {
  const d = spec.data!;
  const max = Math.max(...d.map((x) => x[1]));
  const H = 440, gap = d.length > 8 ? 14 : 22;
  const bw = (CW - gap * (d.length - 1)) / d.length;
  const fs = d.length > 8 ? 24 : 28;
  return (
    <div style={{ position: "absolute", left: PAD, right: PAD, top: 560, height: H + 110 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: H + 50, height: 2, background: C.line }} />
      {d.map(([k, v], i) => {
        const isPeak = spec.peak === String(k);
        const isLast = spec.last && i === d.length - 1;
        const color = isPeak ? C.accent : isLast ? C.woman : C.man;
        const h = (v / max) * H;
        return (
          <div key={String(k)} style={{ position: "absolute", left: i * (bw + gap), width: bw, top: 0, height: H + 50 }}>
            <div style={{ position: "absolute", bottom: h + 10, width: "100%", textAlign: "center", fontWeight: 900, fontSize: fs, color, whiteSpace: "nowrap" }}>{fmtV(v, { ...spec, unit: undefined })}</div>
            <div style={{ position: "absolute", bottom: 0, width: "100%", height: h, background: color, opacity: isPeak || isLast ? 1 : 0.85, borderRadius: "8px 8px 0 0" }} />
            <div style={{ position: "absolute", top: H + 62, width: "100%", textAlign: "center", fontWeight: 800, fontSize: 24, color: isPeak || isLast ? color : C.muted }}>{k}</div>
          </div>
        );
      })}
    </div>
  );
};

// Line chart in SVG.
const Lines: React.FC<{ spec: Spec }> = ({ spec }) => {
  const ss = spec.series!;
  const all = ss.flatMap((s) => s.data);
  const x0 = Math.min(...all.map((p) => +p[0])), x1 = Math.max(...all.map((p) => +p[0]));
  let y0 = Math.min(...all.map((p) => p[1])), y1 = Math.max(...all.map((p) => p[1]));
  const padY = (y1 - y0) * 0.12; y0 = Math.max(0, y0 - padY); y1 = y1 + padY;
  const w = CW - 150, h = 400, top = 40;
  const X = (x: number) => ((x - x0) / (x1 - x0)) * w;
  const Y = (y: number) => top + h - ((y - y0) / (y1 - y0)) * h;
  const decade = Math.ceil(x0 / (x1 - x0 < 20 ? 5 : 10)) * (x1 - x0 < 20 ? 5 : 10);
  const ticks: number[] = []; for (let t = decade; t <= x1; t += x1 - x0 > 50 ? 20 : x1 - x0 < 20 ? 5 : 10) ticks.push(t);
  return (
    <div style={{ position: "absolute", left: PAD, top: 560 }}>
      <div style={{ display: "flex", gap: 28, marginBottom: 6 }}>
        {ss.length > 1 && ss.map((s) => (
          <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 28, height: 8, borderRadius: 4, background: col(s.color) }} />
            <div style={{ fontWeight: 700, fontSize: 24, color: C.man }}>{s.name}</div>
          </div>
        ))}
      </div>
      <svg width={CW} height={h + 90} style={{ overflow: "visible" }}>
        {spec.base && <line x1={X(spec.base)} x2={X(spec.base)} y1={top} y2={top + h} stroke={C.muted} strokeDasharray="6 8" strokeWidth={2} />}
        <line x1={0} x2={w} y1={top + h} y2={top + h} stroke={C.line} strokeWidth={2} />
        {ticks.map((t) => (
          <text key={t} x={X(t)} y={top + h + 40} fill={C.muted} fontSize={24} fontWeight={700} textAnchor="middle" fontFamily="Inter Display, Inter, sans-serif">{t}</text>
        ))}
        {ss.map((s) => {
          const c = col(s.color);
          const path = s.data.map((p, i) => `${i ? "L" : "M"}${X(+p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(" ");
          const first = s.data[0], last = s.data[s.data.length - 1];
          return (
            <g key={s.name}>
              <path d={path} fill="none" stroke={c} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
              <circle cx={X(+last[0])} cy={Y(last[1])} r={10} fill={c} />
              <text x={X(+last[0]) + 18} y={Y(last[1]) + 11} fill={c} fontSize={34} fontWeight={900} fontFamily="Inter Display, Inter, sans-serif">{fmtV(last[1], s)}</text>
              {!spec.marks && !spec.base && <text x={X(+first[0])} y={Y(first[1]) - 18} fill={c} fontSize={28} fontWeight={800} fontFamily="Inter Display, Inter, sans-serif">{fmtV(first[1], s)}</text>}
              {spec.marks?.filter((m) => m !== +last[0]).map((m) => {
                const p = s.data.find((q) => Math.abs(+q[0] - m) < 1e-6); if (!p) return null;
                return (
                  <g key={m}>
                    <circle cx={X(m)} cy={Y(p[1])} r={9} fill={C.accent} />
                    <text x={X(m)} y={Y(p[1]) - 22} fill={C.accent} fontSize={28} fontWeight={900} textAnchor="middle" fontFamily="Inter Display, Inter, sans-serif">{fmtV(p[1], s)}</text>
                    <text x={X(m)} y={Y(p[1]) + 44} fill={C.muted} fontSize={22} fontWeight={700} textAnchor="middle" fontFamily="Inter Display, Inter, sans-serif">{(spec as any).markText?.[String(m)] ?? m}</text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const Graphic: React.FC<{ id: string }> = ({ id }) => {
  const spec = ALL.find((s) => s.id === id)!;
  const body = { bars: Bars, lines: Lines, pairs: Pairs, hbars: HBars, map: TileMap, names: Names }[spec.type as "bars"] ?? Lines;
  return <Shell spec={spec}>{React.createElement(body, { spec })}</Shell>;
};
