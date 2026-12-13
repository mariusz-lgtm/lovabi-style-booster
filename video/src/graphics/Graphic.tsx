import React from "react";
import { AbsoluteFill } from "remotion";
import { Mark } from "../brand/Brand";
import { C, FONT, MONO } from "../ui";
import raw from "./data.json";

type Pt = [string | number, number];
type Series = { name: string; color: "white" | "red"; prefix?: string; suffix?: string; decimals?: number; data: Pt[] };
export type Spec = {
  id: string; type: string; title?: string[]; sub?: string; callout?: string; source?: string;
  data?: Pt[]; prefix?: string; suffix?: string; unit?: string; decimals?: number; peak?: string; last?: boolean; compact?: boolean;
  series?: Series[]; marks?: number[]; base?: number;
};
export const SPECS = (raw as unknown as Spec[]).filter((s) => s.type !== "pairs");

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
  const decade = Math.ceil(x0 / 10) * 10;
  const ticks: number[] = []; for (let t = decade; t <= x1; t += x1 - x0 > 50 ? 20 : 10) ticks.push(t);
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
                const p = s.data.find((q) => +q[0] === m); if (!p) return null;
                return (
                  <g key={m}>
                    <circle cx={X(m)} cy={Y(p[1])} r={9} fill={C.accent} />
                    <text x={X(m)} y={Y(p[1]) - 22} fill={C.accent} fontSize={28} fontWeight={900} textAnchor="middle" fontFamily="Inter Display, Inter, sans-serif">{fmtV(p[1], s)}</text>
                    <text x={X(m)} y={Y(p[1]) + 44} fill={C.muted} fontSize={22} fontWeight={700} textAnchor="middle" fontFamily="Inter Display, Inter, sans-serif">{m}</text>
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
  const spec = SPECS.find((s) => s.id === id)!;
  return <Shell spec={spec}>{spec.type === "bars" ? <Bars spec={spec} /> : <Lines spec={spec} />}</Shell>;
};
