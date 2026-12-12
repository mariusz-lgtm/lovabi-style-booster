import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SfxEvent, SoundLayer } from "../SoundLayer";
import { C, Counter, FONT, Label, makeW, MONO, pop, prog, Tag, UsFlag, Word } from "../ui";
import wordsRaw from "./words.json";

const WORDS = wordsRaw as Word[];
const W = makeW(WORDS);
export const FPS = 30;
export const DURATION_S = WORDS[WORDS.length - 1].e + 2.2;

const OLD = C.man; // 1995 = white
const NEW = C.woman; // today = red

// ---------- timeline (synced to voiceover) ----------
const T = {
  title: 0,
  hook: W("americans"),
  question: W("was"),
  pay: W("let's"),
  house: W("but"),
  college: W("college"),
  marriage: W("no"),
  life: W("the", W("twenty-nine")),
  wage: W("but", W("seventy-nine")),
  cta: W("so", W("less")),
  end: DURATION_S,
};

const SFX: SfxEvent[] = [
  ...[T.hook, T.question, T.pay, T.house, T.college, T.marriage, T.life, T.wage, T.cta].map((at) => ({ kind: "whoosh" as const, at: at - 0.15 })),
  ...[W("harder"), W("decide"), W("tell"), W("tell") + 0.12].map((at) => ({ kind: "click" as const, at })),
  ...[W("twenty-eight"), W("five"), W("doubled"), W("seventy-nine"), W("less")].map((at) => ({ kind: "impact" as const, at })),
  ...[
    W("thirty-four") - 0.3, W("eighty-four") - 0.3, W("one", W("houses")), W("over"), W("six"), W("twelve"),
    W("twenty-seven"), W("twenty-four"), W("thirty", W("today", W("half"))), W("seventy-five"), W("four", W("wage")), W("seven", W("today", W("twenty-five"))), W("adjusted"),
  ].map((at) => ({ kind: "ticker" as const, at })),
];

// ---------- helpers ----------
const Scene: React.FC<{ t: number; from: number; to: number; children: React.ReactNode }> = ({ t, from, to, children }) => {
  if (t < from - 0.05 || t > to + 0.05) return null;
  const inP = prog(t, from, 0.35);
  const outP = interpolate(t, [to - 0.2, to], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: inP * (1 - outP), transform: `translateY(${(1 - inP) * 60 - outP * 40}px)` }}>{children}</AbsoluteFill>;
};

const Chapter: React.FC<{ n: string; title: string; sub?: string }> = ({ n, title, sub }) => (
  <div style={{ position: "absolute", top: 280, left: 0, right: 0, textAlign: "center" }}>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.accent, letterSpacing: 6 }}>{n}</div>
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 78, color: C.man, letterSpacing: 3, marginTop: 6 }}>{title}</div>
    {sub && <Label style={{ marginTop: 10 }} size={28}>{sub}</Label>}
  </div>
);

const Source: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", top: 1250, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontSize: 24, color: C.muted, opacity: 0.8 }}>Source: {children}</div>
);

const Brand: React.FC = () => (
  <div style={{ position: "absolute", top: 150, left: 90, right: 90 }}>
    <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: 6, color: C.muted, textAlign: "right" }}>AMERICA BY THE NUMBERS</div>
    <div style={{ height: 2, marginTop: 14, background: `repeating-linear-gradient(90deg, ${C.line} 0 10px, transparent 10px 16px)` }} />
  </div>
);

const Year: React.FC<{ label: string; color: string; size?: number; solid?: boolean }> = ({ label, color, size = 34, solid }) => (
  <div style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: size, letterSpacing: 3, color: solid ? C.bg : color, background: solid ? color : "transparent", border: `3px solid ${color}`, borderRadius: 10, padding: `${size * 0.18}px ${size * 0.45}px` }}>
    {label}
  </div>
);

const HBar: React.FC<{ label: React.ReactNode; width: number; color: string; value: React.ReactNode; p: number; dashed?: boolean }> = ({ label, width, color, value, p, dashed }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 22, height: 116 }}>
    <div style={{ width: 170, display: "flex", justifyContent: "flex-end" }}>{label}</div>
    <div style={{ width: width * p, height: 70, background: dashed ? "transparent" : color, border: dashed ? `4px dashed ${color}` : "none", boxSizing: "border-box", borderRadius: 10 }} />
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 58, color, opacity: p > 0 ? 1 : 0 }}>{value}</div>
  </div>
);

const Stack: React.FC<{ t: number; start: number; value: number; color: string; label: string; unit?: number }> = ({ t, start, value, color, label, unit = 6 }) => {
  const sheets = Math.round(value / unit);
  const shown = Math.floor(sheets * prog(t, start, 1.2));
  return (
    <div style={{ width: 340, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: 640 }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 84, color, marginBottom: 16, opacity: shown > 0 ? 1 : 0 }}>
        <Counter t={t} start={start} to={value} dur={1.2} prefix="$" suffix="K" />
      </div>
      <div style={{ display: "flex", flexDirection: "column-reverse", alignItems: "center" }}>
        {Array.from({ length: shown }).map((_, i) => (
          <div key={i} style={{ width: 260, height: 11, marginTop: 4, background: color === C.man ? (i % 2 ? "#e8ecf2" : "#ffffff") : i % 2 ? "#c92f4a" : C.woman, borderRadius: 4, transform: "skewX(-24deg)", boxShadow: "0 2px 0 rgba(0,0,0,.35)" }} />
        ))}
      </div>
      <div style={{ marginTop: 24 }}>
        <Year label={label} color={color} />
      </div>
    </div>
  );
};

type Chunk = { words: Word[]; s: number };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: Word[] = [];
  WORDS.forEach((w) => {
    cur.push(w);
    if (cur.length >= 3 || /[.,?!]$/.test(w.t)) {
      out.push({ words: cur, s: cur[0].s });
      cur = [];
    }
  });
  if (cur.length) out.push({ words: cur, s: cur[0].s });
  return out;
})();

const Captions: React.FC<{ t: number }> = ({ t }) => {
  const idx = CHUNKS.findIndex((c, i) => t >= c.s && (i === CHUNKS.length - 1 || t < CHUNKS[i + 1].s));
  if (idx < 0) return null;
  const c = CHUNKS[idx];
  if (t > c.words[c.words.length - 1].e + 0.6) return null;
  return (
    <div style={{ position: "absolute", top: 1345, left: 60, right: 60, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 66, lineHeight: 1.15, textShadow: "0 4px 18px rgba(0,0,0,.6)" }}>
      {c.words.map((w, i) => {
        const active = t >= w.s - 0.03;
        return (
          <span key={i} style={{ color: active && t < w.e + 0.08 ? C.woman : C.man, opacity: active ? 1 : 0.35 }}>
            {w.t.replace(/\.\.\.$/, "…")}{" "}
          </span>
        );
      })}
    </div>
  );
};

// ---------- scenes ----------
const TitleCard: React.FC<{ t: number }> = ({ t }) => (
  <>
    <div style={{ position: "absolute", top: 360, width: "100%", display: "flex", justifyContent: "center", transform: `scale(${pop(t, 0.05)})` }}>
      <UsFlag w={130} />
    </div>
    <div style={{ position: "absolute", top: 470, width: "100%", textAlign: "center", fontFamily: FONT, fontWeight: 900, lineHeight: 1.0 }}>
      <div style={{ color: C.man, fontSize: 92, opacity: prog(t, 0, 0.3) }}>AMERICA</div>
      <div style={{ color: OLD, fontSize: 210, letterSpacing: 4, opacity: prog(t, W("1995") - 0.1, 0.3) }}>1995</div>
      <div style={{ color: C.muted, fontSize: 60, margin: "6px 0", opacity: prog(t, W("versus"), 0.3) }}>VS</div>
      <div style={{ color: NEW, fontSize: 150, letterSpacing: 4, opacity: prog(t, W("today"), 0.3) }}>TODAY</div>
      <Label style={{ marginTop: 26, opacity: prog(t, W("by"), 0.3) }} size={34}>by the numbers</Label>
    </div>
  </>
);

const Hook: React.FC<{ t: number }> = ({ t }) => {
  const earn = W("earn");
  const harder = W("harder");
  return (
    <>
      <div style={{ position: "absolute", top: 380, width: "100%", textAlign: "center" }}>
        <Label size={36} color={C.man}>Paychecks</Label>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 200, color: C.accent, transform: `scale(${pop(t, earn)})` }}>↑</div>
        <Label size={34} color={C.accent} style={{ opacity: prog(t, earn + 0.3, 0.3) }}>higher than ever</Label>
      </div>
      <div style={{ position: "absolute", top: 820, width: "100%", textAlign: "center", opacity: prog(t, W("everything") - 0.2, 0.3) }}>
        <Label size={36} color={C.man}>Feels like</Label>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 96, color: NEW, marginTop: 10, transform: `scale(${pop(t, harder)})` }}>HARDER?</div>
      </div>
    </>
  );
};

const Question: React.FC<{ t: number }> = ({ t }) => {
  const d = W("decide");
  return (
    <>
      <div style={{ position: "absolute", top: 420, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 50 }}>
        <Year label="1995" color={OLD} size={96} />
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 150, color: C.accent, transform: `scale(${pop(t, W("better") - 0.1)})` }}>?</div>
        <Year label="TODAY" color={NEW} size={96} />
      </div>
      <div style={{ position: "absolute", top: 700, width: "100%", textAlign: "center" }}>
        <Label size={40} color={C.man}>Was life better?</Label>
      </div>
      <div style={{ position: "absolute", top: 860, width: "100%", display: "flex", justifyContent: "center", gap: 50 }}>
        {["YES", "NO"].map((s, i) => (
          <div key={s} style={{ transform: `scale(${pop(t, d + i * 0.12)})`, width: 300, padding: "30px 0", textAlign: "center", borderRadius: 24, border: `4px solid ${i ? NEW : OLD}`, color: i ? NEW : OLD, fontFamily: FONT, fontWeight: 900, fontSize: 64, letterSpacing: 4 }}>
            {s}
          </div>
        ))}
      </div>
    </>
  );
};

const Pay: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Chapter n="01" title="PAYCHECK" sub="median household income · per year" />
    <div style={{ position: "absolute", top: 470, width: "100%", display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 70 }}>
      <Stack t={t} start={W("thirty-four") - 0.3} value={34} color={OLD} label="1995" />
      <Stack t={t} start={W("eighty-four") - 0.3} value={84} color={NEW} label="TODAY" />
    </div>
    <div style={{ position: "absolute", top: 1140, width: "100%", textAlign: "center" }}>
      <Tag scale={pop(t, W("twenty-eight"))}>+28% AFTER INFLATION</Tag>
    </div>
    <Source>U.S. Census Bureau (1995: $34,076 · 2024: $83,730)</Source>
  </>
);

const HouseIcon: React.FC<{ color: string; scale: number; label: React.ReactNode }> = ({ color, scale, label }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 430 }}>
    <div style={{ height: 380, display: "flex", alignItems: "flex-end" }}>
      <svg width={300 * scale} height={260 * scale} viewBox="0 0 300 260">
        <path d="M20 120 L150 20 L280 120" stroke={color} strokeWidth="16" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="50" y="110" width="200" height="140" rx="10" fill="none" stroke={color} strokeWidth="16" />
        <rect x="128" y="170" width="44" height="80" rx="6" fill={color} />
      </svg>
    </div>
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 84, color, marginTop: 12 }}>{label}</div>
  </div>
);

const House: React.FC<{ t: number }> = ({ t }) => {
  const s95 = W("one", W("houses"));
  const sNow = W("over");
  const sRatio = W("almost", W("thousand", sNow));
  return (
    <>
      <Chapter n="02" title="HOUSE" sub="median home sale price" />
      <div style={{ position: "absolute", top: 450, width: "100%", display: "flex", justifyContent: "center", gap: 20 }}>
        <div style={{ opacity: prog(t, s95 - 0.2, 0.3) }}>
          <HouseIcon color={OLD} scale={0.25 + 0.75 * prog(t, s95, 0.8) * (134 / 405)} label={<Counter t={t} start={s95} to={134} prefix="$" suffix="K" />} />
        </div>
        <div style={{ opacity: prog(t, sNow - 0.2, 0.3) }}>
          <HouseIcon color={NEW} scale={0.25 + 0.75 * prog(t, sNow, 0.8)} label={<Counter t={t} start={sNow} to={405} prefix="$" suffix="K" />} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1000, width: "100%", display: "flex", justifyContent: "center", gap: 40, opacity: prog(t, sRatio, 0.3) }}>
        <Year label="3.9 YEARS OF PAY" color={OLD} size={34} />
        <div style={{ transform: `scale(${pop(t, W("five"))})` }}>
          <Year label="4.8 YEARS OF PAY" color={NEW} size={34} solid />
        </div>
      </div>
      <Source>Census/HUD via FRED (Q2 1995 · Q3 2025); price ÷ median household income</Source>
    </>
  );
};

const College: React.FC<{ t: number }> = ({ t }) => {
  const H = 400;
  const max = 12500;
  const s95 = W("six");
  const sNow = W("twelve");
  const bar = (start: number, val: number, color: string, label: string) => {
    const p = prog(t, start, 1.0);
    return (
      <div style={{ width: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: H + 120 }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 70, color, opacity: p > 0 ? 1 : 0 }}>
          <Counter t={t} start={start} to={val} prefix="$" dur={1.0} />
        </div>
        <div style={{ width: 220, height: (val / max) * H * p, background: color, borderRadius: "12px 12px 0 0", marginTop: 12 }} />
        <div style={{ marginTop: 20 }}>
          <Year label={label} color={color} />
        </div>
      </div>
    );
  };
  return (
    <>
      <Chapter n="03" title="COLLEGE" sub="public 4-year tuition · in today's dollars" />
      <div style={{ position: "absolute", top: 540, width: "100%", display: "flex", justifyContent: "center", gap: 80 }}>
        {bar(s95, 5940, OLD, "1995")}
        {bar(sNow, 11950, NEW, "TODAY")}
      </div>
      <div style={{ position: "absolute", top: 1110, width: "100%", textAlign: "center" }}>
        <Tag scale={pop(t, W("doubled"))}>2× AFTER INFLATION</Tag>
      </div>
      <Source>College Board, Trends in College Pricing 2025 (1995-96 vs 2025-26)</Source>
    </>
  );
};

const AgeRow: React.FC<{ t: number; who: string; a: number; b: number; sa: number; sb: number }> = ({ t, who, a, b, sa, sb }) => {
  const x = (age: number) => ((age - 20) / (32 - 20)) * 760;
  const pa = prog(t, sa, 0.8);
  const pb = prog(t, sb, 0.8);
  return (
    <div style={{ width: 860, marginBottom: 70 }}>
      <Label size={34} color={C.man}>{who}</Label>
      <div style={{ position: "relative", height: 150, marginTop: 14 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 72, height: 6, borderRadius: 3, background: C.line }} />
        {[20, 24, 28, 32].map((v) => (
          <div key={v} style={{ position: "absolute", left: x(v) - 20, top: 100, width: 40, textAlign: "center", fontFamily: FONT, fontSize: 24, color: C.muted }}>{v}</div>
        ))}
        <div style={{ position: "absolute", left: x(20), top: 70, height: 10, width: (x(b) - x(20)) * pb, background: NEW, borderRadius: 5, opacity: 0.35 }} />
        {[
          { v: a, p: pa, c: OLD, s: sa },
          { v: b, p: pb, c: NEW, s: sb },
        ].map((d, i) => (
          <div key={i} style={{ position: "absolute", left: x(20 + (d.v - 20) * d.p) - 50, top: i ? -6 : -6, width: 100, textAlign: "center", opacity: d.p > 0 ? 1 : 0 }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 48, color: d.c }}>
              <Counter t={t} start={d.s} to={d.v} decimals={1} dur={0.8} />
            </div>
            <div style={{ width: 26, height: 26, borderRadius: 13, background: d.c, margin: "2px auto 0", border: `4px solid ${C.bg}` }} />
          </div>
        ))}
      </div>
    </div>
  );
};

const Marriage: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Chapter n="04" title="FIRST MARRIAGE" sub="median age" />
    <div style={{ position: "absolute", top: 500, width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <AgeRow t={t} who="Men" a={26.7} b={30.2} sa={W("twenty-seven")} sb={W("thirty", W("today", W("half")))} />
      <AgeRow t={t} who="Women" a={24.5} b={28.6} sa={W("twenty-four")} sb={W("twenty-nine")} />
      <div style={{ display: "flex", gap: 30 }}>
        <Year label="MID-'90s" color={OLD} size={28} />
        <Year label="TODAY" color={NEW} size={28} />
      </div>
    </div>
    <Source>U.S. Census Bureau (1994 · 2024)</Source>
  </>
);

const Life: React.FC<{ t: number }> = ({ t }) => {
  const sx = (y: number) => ((y - 70) / (80 - 70)) * 520;
  const s95 = W("seventy-five");
  const sNow = W("seventy-nine");
  return (
    <>
      <Chapter n="05" title="LIFE EXPECTANCY" sub="years, at birth" />
      <div style={{ position: "absolute", top: 600, left: 60, right: 60 }}>
        <HBar label={<Year label="1995" color={OLD} />} width={sx(75.8)} color={OLD} p={prog(t, s95, 0.9)} value={<Counter t={t} start={s95} to={75.8} decimals={1} />} />
        <HBar label={<Year label="TODAY" color={NEW} />} width={sx(79.0)} color={NEW} p={prog(t, sNow, 0.9)} value={<Counter t={t} start={sNow} to={79.0} decimals={1} />} />
      </div>
      <div style={{ position: "absolute", top: 940, width: "100%", textAlign: "center" }}>
        <Tag scale={pop(t, sNow + 0.5)}>+3.2 YEARS</Tag>
      </div>
      <Source>CDC NCHS (1995 · 2024)</Source>
    </>
  );
};

const Wage: React.FC<{ t: number }> = ({ t }) => {
  const max = 9;
  const Wd = 470;
  const s95 = W("four", W("wage"));
  const sNow = W("seven", W("today", W("twenty-five")));
  const sAdj = W("adjusted");
  return (
    <>
      <Chapter n="06" title="MINIMUM WAGE" sub="federal, per hour" />
      <div style={{ position: "absolute", top: 520, left: 40, right: 40 }}>
        <HBar label={<Year label="1995" color={OLD} />} width={(4.25 / max) * Wd} color={OLD} p={prog(t, s95, 0.8)} value={<Counter t={t} start={s95} to={4.25} decimals={2} prefix="$" />} />
        <HBar label={<Year label="TODAY" color={NEW} />} width={(7.25 / max) * Wd} color={NEW} p={prog(t, sNow, 0.8)} value={<Counter t={t} start={sNow} to={7.25} decimals={2} prefix="$" />} />
        <div style={{ opacity: prog(t, sAdj - 0.1, 0.3) }}>
          <HBar label={<Label size={22} color={OLD} style={{ textAlign: "right", letterSpacing: 2 }}>1995 wage<br />in today's $</Label>} width={(8.75 / max) * Wd} color={OLD} dashed p={prog(t, sAdj, 0.9)} value={<Counter t={t} start={sAdj} to={8.75} decimals={2} prefix="$" />} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1010, width: "100%", textAlign: "center" }}>
        <Tag scale={pop(t, W("less"))}>−17% BUYING POWER</Tag>
      </div>
      <Source>U.S. Dept. of Labor; BLS CPI-U (1995 → 2024)</Source>
    </>
  );
};

const Cta: React.FC<{ t: number }> = ({ t }) => {
  const b = W("better", T.cta);
  const flip = t < b ? "?" : Math.floor((t - b) / 0.55) % 2 === 0 ? ">" : "<";
  const tell = W("tell");
  return (
    <>
      <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center" }}>
        <Label color={C.man} size={40}>Better in 1995?</Label>
      </div>
      <div style={{ position: "absolute", top: 470, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}>
        <Year label="1995" color={OLD} size={96} />
        <div style={{ width: 140, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 150, color: C.accent }}>{flip}</div>
        <Year label="TODAY" color={NEW} size={96} />
      </div>
      <div style={{ position: "absolute", top: 860, width: "100%", display: "flex", justifyContent: "center", gap: 50 }}>
        {["YES", "NO"].map((s, i) => (
          <div key={s} style={{ transform: `scale(${pop(t, tell + i * 0.12)})`, width: 300, padding: "30px 0", textAlign: "center", borderRadius: 24, background: i ? NEW : OLD, color: i ? C.man : C.bg, fontFamily: FONT, fontWeight: 900, fontSize: 64, letterSpacing: 4 }}>
            {s}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 1040, width: "100%", textAlign: "center", opacity: prog(t, tell + 0.3, 0.3) }}>
        <Label color={C.accent} size={32}>↓ comment below ↓</Label>
      </div>
    </>
  );
};

const BG = `radial-gradient(ellipse at 50% 40%, #131c36 0%, ${C.bg} 65%)`;

export const Video1995: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const loop = interpolate(t, [DURATION_S - 0.6, DURATION_S - 0.05], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: BG, fontFamily: FONT }}>
      <Audio src={staticFile("v1995/vo.mp3")} />
      <SoundLayer fps={FPS} durationS={DURATION_S} events={SFX} />
      <Brand />
      <Scene t={t} from={T.title} to={T.hook}><TitleCard t={t} /></Scene>
      <Scene t={t} from={T.hook} to={T.question}><Hook t={t} /></Scene>
      <Scene t={t} from={T.question} to={T.pay}><Question t={t} /></Scene>
      <Scene t={t} from={T.pay} to={T.house}><Pay t={t} /></Scene>
      <Scene t={t} from={T.house} to={T.college}><House t={t} /></Scene>
      <Scene t={t} from={T.college} to={T.marriage}><College t={t} /></Scene>
      <Scene t={t} from={T.marriage} to={T.life}><Marriage t={t} /></Scene>
      <Scene t={t} from={T.life} to={T.wage}><Life t={t} /></Scene>
      <Scene t={t} from={T.wage} to={T.cta}><Wage t={t} /></Scene>
      <Scene t={t} from={T.cta} to={T.end + 1}><Cta t={t} /></Scene>
      {loop > 0 && (
        <AbsoluteFill style={{ opacity: loop, background: BG }}>
          <Brand />
          <TitleCard t={6} />
        </AbsoluteFill>
      )}
      <Captions t={t} />
    </AbsoluteFill>
  );
};
