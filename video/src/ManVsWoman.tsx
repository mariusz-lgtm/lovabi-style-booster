import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SfxEvent, SoundLayer } from "./SoundLayer";
import { C, Counter, FONT, Label, ManIcon, MONO, pop, prog, Tag, UsFlag, W, WomanIcon, WORDS } from "./ui";

export const FPS = 30;
const LAST = WORDS[WORDS.length - 1].e;
export const DURATION_S = LAST + 2.2;

// ---------- scene boundaries (seconds, synced to voiceover) ----------
const T = {
  title: 0,
  hook: W("he"),
  question: W("so"),
  degree: W("let's"),
  home: W("women", W("third")),
  pay: W("but", W("seven")),
  time: W("they"),
  health: W("when"),
  years: W("a", W("eight")),
  check: W("but", W("twenty-one")),
  cta: W("so", W("smaller")),
  end: DURATION_S,
};


// ---------- sound design cues (seconds) ----------
const SFX: SfxEvent[] = [
  ...[T.hook, T.question, T.degree, T.home, T.pay, T.time, T.health, T.years, T.check, T.cta].map((at) => ({ kind: "whoosh" as const, at: at - 0.15 })),
  ...[W("easier"), W("decide"), W("same"), W("tell"), W("tell") + 0.12].map((at) => ({ kind: "click" as const, at })),
  ...[W("does"), W("third") + 0.25, W("eighty-two"), W("four", W("security"))].map((at) => ({ kind: "impact" as const, at })),
  ...[
    W("lives"), W("she"), W("retires"), W("nearly"), W("just"),
    W("one", W("sooner")), W("one", W("parents")), W("sixty-nine") - 0.3, W("fifty-seven") - 0.3,
    W("half", W("they")), W("forty"), W("one", W("lose")), W("one", W("women", W("sixty-five"))),
    W("eighteen") - 0.4, W("twenty-one") - 0.4, T.check + 0.1, W("her") - 0.1,
  ].map((at) => ({ kind: "ticker" as const, at })),
];

// ---------- layout helpers ----------
const Scene: React.FC<{ t: number; from: number; to: number; children: React.ReactNode }> = ({ t, from, to, children }) => {
  if (t < from - 0.05 || t > to + 0.05) return null;
  const inP = prog(t, from, 0.35);
  const outP = interpolate(t, [to - 0.2, to], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: inP * (1 - outP), transform: `translateY(${(1 - inP) * 60 - outP * 40}px)` }}>{children}</AbsoluteFill>
  );
};

const Chapter: React.FC<{ n: string; title: string; sub?: string }> = ({ n, title, sub }) => (
  <div style={{ position: "absolute", top: 280, left: 0, right: 0, textAlign: "center" }}>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.accent, letterSpacing: 6 }}>{n}</div>
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 78, color: C.man, letterSpacing: 3, marginTop: 6 }}>{title}</div>
    {sub && <Label style={{ marginTop: 10 }} size={28}>{sub}</Label>}
  </div>
);

const Source: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", top: 1250, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontSize: 24, color: C.muted, opacity: 0.8 }}>
    Source: {children}
  </div>
);

const Brand: React.FC = () => (
  <div style={{ position: "absolute", top: 150, left: 90, right: 90 }}>
    <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: 6, color: C.muted, textAlign: "right" }}>AMERICA BY THE NUMBERS</div>
    <div style={{ height: 2, marginTop: 14, background: `repeating-linear-gradient(90deg, ${C.line} 0 10px, transparent 10px 16px)` }} />
  </div>
);

// ---------- captions ----------
type Chunk = { words: typeof WORDS; s: number };
const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  let cur: typeof WORDS = [];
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
    <div style={{ position: "absolute", top: 340, width: "100%", display: "flex", justifyContent: "center", transform: `scale(${pop(t, 0.05)})` }}>
      <UsFlag w={130} />
    </div>
    <div style={{ position: "absolute", top: 450, width: "100%", textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 96, lineHeight: 1.05, letterSpacing: 2 }}>
      <div style={{ color: C.man, opacity: prog(t, 0, 0.3) }}>AMERICAN MAN</div>
      <div style={{ color: C.muted, fontSize: 64, margin: "8px 0", opacity: prog(t, W("versus"), 0.3) }}>VS</div>
      <div style={{ color: C.woman, opacity: prog(t, W("american", 1), 0.3) }}>AMERICAN WOMAN</div>
      <Label style={{ marginTop: 22, opacity: prog(t, W("by"), 0.3) }} size={34}>by the numbers</Label>
    </div>
    <div style={{ position: "absolute", top: 900, width: "100%", display: "flex", justifyContent: "center", gap: 90 }}>
      <ManIcon color={C.man} size={300} />
      <WomanIcon color={C.woman} size={300} />
    </div>
    <div style={{ position: "absolute", top: 1215, left: 240, right: 240, height: 3, background: C.line }} />
  </>
);

const HBar: React.FC<{ icon: React.ReactNode; width: number; color: string; value: React.ReactNode; p: number; valueGap?: number }> = ({ icon, width, color, value, p, valueGap = 0 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 26, height: 120 }}>
    <div style={{ width: 60, display: "flex", justifyContent: "center" }}>{icon}</div>
    <div style={{ width: width * p, height: 74, background: color, borderRadius: 10 }} />
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 60, color, opacity: p > 0 ? 1 : 0, marginLeft: valueGap }}>{value}</div>
  </div>
);

const Hook: React.FC<{ t: number }> = ({ t }) => {
  const sLife = W("lives");
  const sShe = W("she");
  const sRet = W("retires");
  const sx = (y: number) => ((y - 60) / (85 - 60)) * 560;
  return (
    <>
      <div style={{ position: "absolute", top: 330, left: 90, right: 90 }}>
        <Label size={34} color={C.man}>Life expectancy</Label>
        <div style={{ marginTop: 20 }}>
          <HBar icon={<ManIcon color={C.man} size={110} />} width={sx(76.5)} color={C.man} p={prog(t, sLife, 0.9)} value={<Counter t={t} start={sLife} to={76.5} decimals={1} />} />
          <HBar icon={<WomanIcon color={C.woman} size={110} />} width={sx(81.4)} color={C.woman} p={prog(t, sShe, 0.9)} value={<Counter t={t} start={sShe} to={81.4} decimals={1} />} />
        </div>
        <div style={{ marginTop: 18, marginLeft: 86 }}>
          <Tag scale={pop(t, W("does..."))}>−4.9 YEARS FOR HIM</Tag>
        </div>
      </div>
      <div style={{ position: "absolute", top: 860, left: 90, right: 90, opacity: prog(t, sRet - 0.2, 0.3) }}>
        <Label size={34} color={C.man}>Full retirement age</Label>
        <div style={{ marginTop: 20 }}>
          <HBar icon={<ManIcon color={C.man} size={110} />} width={sx(67)} color={C.man} p={prog(t, sRet, 0.8)} value={<Counter t={t} start={sRet} to={67} />} />
          <HBar icon={<WomanIcon color={C.woman} size={110} />} width={sx(67)} color={C.woman} p={prog(t, sRet + 0.15, 0.8)} value={<Counter t={t} start={sRet + 0.15} to={67} />} />
        </div>
        <div style={{ position: "absolute", right: 0, top: 120, transform: `scale(${pop(t, W("same"))})`, fontFamily: FONT, fontWeight: 900, fontSize: 150, color: C.accent }}>=</div>
      </div>
      <Source>CDC NCHS (2024), Social Security Administration</Source>
    </>
  );
};

const Question: React.FC<{ t: number }> = ({ t }) => {
  const q = W("easier");
  const d = W("decide");
  const pulse = 1 + 0.06 * Math.sin((t - q) * 8);
  return (
    <>
      <div style={{ position: "absolute", top: 380, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 60 }}>
        <ManIcon color={C.man} size={420} />
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 220, color: C.accent, transform: `scale(${pop(t, q) * (t > q + 0.5 ? pulse : 1)})` }}>?</div>
        <WomanIcon color={C.woman} size={420} />
      </div>
      <div style={{ position: "absolute", top: 940, width: "100%", display: "flex", justifyContent: "center", gap: 50 }}>
        {["YES", "NO"].map((s, i) => (
          <div key={s} style={{ transform: `scale(${pop(t, d + i * 0.12)})`, width: 300, padding: "30px 0", textAlign: "center", borderRadius: 24, border: `4px solid ${i ? C.woman : C.man}`, color: i ? C.woman : C.man, fontFamily: FONT, fontWeight: 900, fontSize: 64, letterSpacing: 4 }}>
            {s}
          </div>
        ))}
      </div>
    </>
  );
};

const Ring: React.FC<{ t: number; start: number; pct: number; color: string; dim: string; label: string; icon: React.ReactNode }> = ({ t, start, pct, color, dim, label, icon }) => {
  const r = 165;
  const circ = 2 * Math.PI * r;
  const p = prog(t, start, 1.1);
  return (
    <div style={{ position: "relative", width: 400, height: 520, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width={400} height={400} viewBox="0 0 400 400">
        <circle cx="200" cy="200" r={r} stroke={dim} strokeWidth="36" fill="none" />
        <circle cx="200" cy="200" r={r} stroke={color} strokeWidth="36" fill="none" strokeLinecap="round" strokeDasharray={`${(circ * pct * p) / 100} ${circ}`} transform="rotate(-90 200 200)" />
      </svg>
      <div style={{ position: "absolute", top: 140, width: "100%", textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 96, color }}>
        <Counter t={t} start={start} to={pct} dur={1.1} suffix="%" />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 10 }}>
        {icon}
        <Label color={color} size={34}>{label}</Label>
      </div>
    </div>
  );
};

const Degree: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Chapter n="01" title="COLLEGE DEGREE" sub="bachelor's degree · ages 25–34" />
    <div style={{ position: "absolute", top: 560, width: "100%", display: "flex", justifyContent: "center", gap: 40 }}>
      <Ring t={t} start={W("just")} pct={37} color={C.man} dim={C.dead} label="Men" icon={<ManIcon color={C.man} size={70} />} />
      <Ring t={t} start={W("nearly")} pct={47} color={C.woman} dim={C.womanDim} label="Women" icon={<WomanIcon color={C.woman} size={70} />} />
    </div>
    <div style={{ position: "absolute", top: 1110, width: "100%", textAlign: "center" }}>
      <Tag scale={pop(t, W("third") + 0.25)}>+10 PTS FOR WOMEN</Tag>
    </div>
    <Source>Pew Research Center, Census CPS 2024</Source>
  </>
);

const House: React.FC<{ t: number; start: number; n: number; color: string; dim: string; Icon: typeof ManIcon; label: string; pct: number }> = ({ t, start, n, color, dim, Icon, label, pct }) => {
  const p = prog(t, start, 0.8);
  const iconSize = n > 5 ? 112 : 140;
  return (
    <div style={{ width: 440, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width={440} height={170} viewBox="0 0 440 170">
        <path d="M20 165 L220 15 L420 165" stroke={color} strokeWidth="12" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <div style={{ width: 380, height: 260, border: `12px solid ${color}`, borderTop: "none", borderRadius: "0 0 18px 18px", display: "flex", flexWrap: "wrap", justifyContent: "center", alignContent: "center", gap: 6, padding: 10, boxSizing: "border-box" }}>
        {Array.from({ length: n }).map((_, i) => (
          <Icon key={i} color={i === 0 ? (p > 0 ? color : dim) : dim} size={iconSize} style={{ transform: i === 0 ? `scale(${1 + 0.25 * pop(t, start) * (1 - prog(t, start + 0.4, 0.4))})` : undefined }} />
        ))}
      </div>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 92, color, marginTop: 24, opacity: p > 0 ? 1 : 0.25 }}>1 IN {n}</div>
      <Label color={color} size={30}>{label} · {Math.round(pct * p)}%</Label>
    </div>
  );
};

const Home: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Chapter n="02" title="LIVING WITH PARENTS" sub="ages 25–34" />
    <div style={{ position: "absolute", top: 600, width: "100%", display: "flex", justifyContent: "center", gap: 30 }}>
      <House t={t} start={W("one", W("sooner"))} n={5} color={C.man} dim={C.dead} Icon={ManIcon} label="Men" pct={20} />
      <House t={t} start={W("one", W("parents"))} n={7} color={C.woman} dim={C.womanDim} Icon={WomanIcon} label="Women" pct={15} />
    </div>
    <Source>Pew Research Center, American Community Survey 2023</Source>
  </>
);

const Stack: React.FC<{ t: number; start: number; value: number; color: string; label: string; Icon: typeof ManIcon }> = ({ t, start, value, color, label, Icon }) => {
  const sheets = Math.round(value / 3);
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
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 24 }}>
        <Icon color={color} size={70} />
        <Label color={color} size={34}>{label}</Label>
      </div>
    </div>
  );
};

const Pay: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Chapter n="03" title="PAYCHECK" sub="median full-time earnings · per year" />
    <div style={{ position: "absolute", top: 470, width: "100%", display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 70 }}>
      <Stack t={t} start={W("sixty-nine") - 0.3} value={69} color={C.man} label="Men" Icon={ManIcon} />
      <Stack t={t} start={W("fifty-seven") - 0.3} value={57} color={C.woman} label="Women" Icon={WomanIcon} />
    </div>
    <div style={{ position: "absolute", top: 1140, width: "100%", textAlign: "center" }}>
      <Tag scale={pop(t, W("eighty-two"))}>82¢ ON THE DOLLAR</Tag>
    </div>
    <Source>Bureau of Labor Statistics, 2025</Source>
  </>
);

const Clock: React.FC<{ t: number; start: number; min: number; color: string; dim: string; Icon: typeof ManIcon; title: string; sub: string }> = ({ t, start, min, color, dim, Icon, title, sub }) => {
  const p = prog(t, start, 1.1);
  const a = (min / 60) * 360 * p;
  const rad = ((a - 90) * Math.PI) / 180;
  const R = 120;
  const large = a > 180 ? 1 : 0;
  const x = 130 + R * Math.cos(rad);
  const y = 130 + R * Math.sin(rad);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 40, width: 900, height: 330, padding: "0 30px", borderRadius: 28, background: C.bg2, border: `2px solid ${C.line}`, boxSizing: "border-box" }}>
      <svg width={260} height={260} viewBox="0 0 260 260">
        <circle cx="130" cy="130" r={R} fill={dim} />
        {a > 0.5 && <path d={`M130 130 L130 ${130 - R} A${R} ${R} 0 ${large} 1 ${x} ${y} Z`} fill={color} />}
        {Array.from({ length: 12 }).map((_, i) => {
          const r2 = ((i * 30 - 90) * Math.PI) / 180;
          return <line key={i} x1={130 + 104 * Math.cos(r2)} y1={130 + 104 * Math.sin(r2)} x2={130 + 120 * Math.cos(r2)} y2={130 + 120 * Math.sin(r2)} stroke={C.bg} strokeWidth="4" />;
        })}
      </svg>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Icon color={color} size={64} />
          <Label color={color} size={34}>{title}</Label>
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 110, color, lineHeight: 1.05, marginTop: 6 }}>
          <Counter t={t} start={start} to={min} dur={1.1} prefix="+" suffix=" min" />
        </div>
        <Label size={26}>{sub}</Label>
      </div>
    </div>
  );
};

const Time: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Chapter n="04" title="TIME" sub="how they split the day" />
    <div style={{ position: "absolute", top: 560, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
      <Clock t={t} start={W("half", W("they"))} min={33} color={C.man} dim={C.dead} Icon={ManIcon} title="Men · paid work" sub="more per workday" />
      <div style={{ opacity: prog(t, W("mom") - 0.3, 0.3) }}>
        <Clock t={t} start={W("forty")} min={41} color={C.woman} dim={C.womanDim} Icon={WomanIcon} title="Women · kids" sub="more childcare per day" />
      </div>
    </div>
    <Source>BLS American Time Use Survey 2024</Source>
  </>
);

const IconRow: React.FC<{ t: number; start: number; dead: number; color: string; Icon: typeof ManIcon }> = ({ t, start, dead, color, Icon }) => {
  const d = dead * prog(t, start, 1.2);
  return (
    <div style={{ display: "flex", gap: 14 }}>
      {Array.from({ length: 10 }).map((_, i) => {
        const fromRight = 9 - i;
        const f = Math.max(0, Math.min(1, d - fromRight));
        return (
          <div key={i} style={{ position: "relative", width: 70, height: 140 }}>
            <Icon color={color} size={140} style={{ position: "absolute", left: 0, top: 0 }} />
            <div style={{ position: "absolute", right: 0, top: 0, width: 70 * f, height: 140, overflow: "hidden" }}>
              <Icon color={C.dead} size={140} style={{ position: "absolute", right: 0, top: 0 }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Health: React.FC<{ t: number }> = ({ t }) => {
  const sm = W("one", W("lose"));
  const sw = W("one", W("women", W("sixty-five")));
  return (
    <>
      <Chapter n="05" title="HEALTH" sub="never reach age 65" />
      <div style={{ position: "absolute", top: 560, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 50 }}>
        {[
          { s: sm, dead: 2.09, color: C.man, Icon: ManIcon, txt: "1 IN 5", pct: 21 },
          { s: sw, dead: 1.26, color: C.woman, Icon: WomanIcon, txt: "1 IN 8", pct: 13 },
        ].map((r, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: i ? prog(t, W("for", W("sixty-five")) - 0.1, 0.3) : 1 }}>
            <IconRow t={t} start={r.s} dead={r.dead} color={r.color} Icon={r.Icon} />
            <div style={{ display: "flex", alignItems: "baseline", gap: 24, marginTop: 14 }}>
              <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 76, color: r.color }}>{r.txt}</span>
              <Label color={r.color} size={34}>
                <Counter t={t} start={r.s} to={r.pct} dur={1.2} suffix="%" />
              </Label>
            </div>
          </div>
        ))}
      </div>
      <Source>Social Security Administration, period life table 2023</Source>
    </>
  );
};

const Years: React.FC<{ t: number }> = ({ t }) => {
  const H = 460;
  const y = (age: number) => ((age - 65) / (90 - 65)) * H;
  const sm = W("eighteen") - 0.4;
  const sw = W("twenty-one") - 0.4;
  const bar = (start: number, val: number, color: string, Icon: typeof ManIcon, label: string) => {
    const p = prog(t, start, 1.1);
    return (
      <div style={{ width: 230, height: H + 190, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end" }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 72, color, opacity: p > 0 ? 1 : 0 }}>
          <Counter t={t} start={start} to={val} decimals={1} dur={1.1} />
          <span style={{ fontSize: 36 }}> yrs</span>
        </div>
        <div style={{ width: 200, height: y(65 + val) * p, background: color, borderRadius: "12px 12px 0 0", marginTop: 12 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 18, position: "absolute", top: H + 205 }}>
          <Icon color={color} size={60} />
          <Label color={color} size={30}>{label}</Label>
        </div>
      </div>
    );
  };
  return (
    <>
      <Chapter n="06" title="RETIREMENT" sub="years left after 65" />
      <div style={{ position: "absolute", top: 450, left: 90, right: 90, height: H + 190 }}>
        {[65, 70, 75, 80, 85, 90].map((a) => (
          <div key={a} style={{ position: "absolute", left: 0, right: 0, top: 190 + H - y(a), borderTop: `2px dashed ${C.line}` }}>
            <span style={{ position: "absolute", left: 0, top: -34, fontFamily: FONT, fontSize: 26, color: C.muted }}>{a}</span>
          </div>
        ))}
        <div style={{ position: "absolute", left: 120, right: 40, top: 0, display: "flex", justifyContent: "space-around" }}>
          {bar(sm, 18.4, C.man, ManIcon, "Men")}
          {bar(sw, 20.8, C.woman, WomanIcon, "Women")}
        </div>
      </div>
      <Source>CDC NCHS, life expectancy at 65 (2024)</Source>
    </>
  );
};

const Check: React.FC<{ t: number }> = ({ t }) => {
  const max = 2400;
  const Wd = 600;
  const s0 = T.check;
  const sw = W("her") - 0.1;
  const pm = prog(t, s0 + 0.1, 0.9);
  const pw = prog(t, sw, 0.9);
  const gapP = pop(t, W("four", W("security")));
  return (
    <>
      <Chapter n="06" title="RETIREMENT" sub="average Social Security check · per month" />
      <div style={{ position: "absolute", top: 600, left: 90, right: 60 }}>
        <HBar icon={<ManIcon color={C.man} size={110} />} width={(2181 / max) * Wd} color={C.man} p={pm} value={<Counter t={t} start={s0 + 0.1} to={2181} prefix="$" dur={0.9} style={{ fontSize: 52 }} />} />
        <div style={{ position: "relative" }}>
          <HBar icon={<WomanIcon color={C.woman} size={110} />} width={(1780 / max) * Wd} color={C.woman} p={pw} valueGap={((2181 - 1780) / max) * Wd} value={<Counter t={t} start={sw} to={1780} prefix="$" dur={0.9} style={{ fontSize: 52 }} />} />
          <div style={{ position: "absolute", left: 86 + (1780 / max) * Wd, top: 23, width: ((2181 - 1780) / max) * Wd, height: 74, border: `3px dashed ${C.accent}`, borderRadius: 10, opacity: gapP > 0 ? 1 : 0, boxSizing: "border-box" }} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 960, width: "100%", textAlign: "center" }}>
        <Tag scale={gapP} style={{ fontSize: 56 }}>−$401 EVERY MONTH</Tag>
      </div>
      <Source>SSA Annual Statistical Supplement 2025 (Dec 2024)</Source>
    </>
  );
};

const Cta: React.FC<{ t: number }> = ({ t }) => {
  const r = W("really");
  const flip = t < r ? "?" : Math.floor((t - r) / 0.55) % 2 === 0 ? "=" : "≠";
  const tell = W("tell");
  return (
    <>
      <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center" }}>
        <Label color={C.man} size={40}>Equal shot?</Label>
      </div>
      <div style={{ position: "absolute", top: 430, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 60 }}>
        <ManIcon color={C.man} size={400} />
        <div style={{ width: 200, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 200, color: C.accent }}>{flip}</div>
        <WomanIcon color={C.woman} size={400} />
      </div>
      <div style={{ position: "absolute", top: 940, width: "100%", display: "flex", justifyContent: "center", gap: 50 }}>
        {["YES", "NO"].map((s, i) => (
          <div key={s} style={{ transform: `scale(${pop(t, tell + i * 0.12)})`, width: 300, padding: "30px 0", textAlign: "center", borderRadius: 24, background: i ? C.woman : C.man, color: i ? C.man : C.bg, fontFamily: FONT, fontWeight: 900, fontSize: 64, letterSpacing: 4 }}>
            {s}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 1110, width: "100%", textAlign: "center", opacity: prog(t, tell + 0.3, 0.3) }}>
        <Label color={C.accent} size={32}>↓ comment below ↓</Label>
      </div>
    </>
  );
};

// ---------- main ----------
export const ManVsWoman: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const loop = interpolate(t, [DURATION_S - 0.6, DURATION_S - 0.05], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #131c36 0%, ${C.bg} 65%)`, fontFamily: FONT }}>
      <Audio src={staticFile("vo.mp3")} />
      <SoundLayer fps={FPS} durationS={DURATION_S} events={SFX} />
      <Brand />
      <Scene t={t} from={T.title} to={T.hook}><TitleCard t={t} /></Scene>
      <Scene t={t} from={T.hook} to={T.question}><Hook t={t} /></Scene>
      <Scene t={t} from={T.question} to={T.degree}><Question t={t} /></Scene>
      <Scene t={t} from={T.degree} to={T.home}><Degree t={t} /></Scene>
      <Scene t={t} from={T.home} to={T.pay}><Home t={t} /></Scene>
      <Scene t={t} from={T.pay} to={T.time}><Pay t={t} /></Scene>
      <Scene t={t} from={T.time} to={T.health}><Time t={t} /></Scene>
      <Scene t={t} from={T.health} to={T.years}><Health t={t} /></Scene>
      <Scene t={t} from={T.years} to={T.check}><Years t={t} /></Scene>
      <Scene t={t} from={T.check} to={T.cta}><Check t={t} /></Scene>
      <Scene t={t} from={T.cta} to={T.end + 1}><Cta t={t} /></Scene>
      {loop > 0 && (
        <AbsoluteFill style={{ opacity: loop, background: `radial-gradient(ellipse at 50% 40%, #131c36 0%, ${C.bg} 65%)` }}>
          <Brand />
          <TitleCard t={5} />
        </AbsoluteFill>
      )}
      <Captions t={t} />
    </AbsoluteFill>
  );
};
