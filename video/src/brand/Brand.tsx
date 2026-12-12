import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT, MONO } from "../ui";

export const BRAND = {
  name: "America by the Numbers",
  handle: "@americabythenumbers",
  tagline: "The U.S. explained in 60-second data stories",
};

/** Logo mark: three rising bars (white / red / yellow) with a star, on a dotted baseline. */
export const Mark: React.FC<{ size: number; withBg?: boolean }> = ({ size, withBg = true }) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    {withBg && (
      <>
        <defs>
          <radialGradient id="bgGrad" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#16203d" />
            <stop offset="100%" stopColor={C.bg} />
          </radialGradient>
        </defs>
        <rect width="200" height="200" fill="url(#bgGrad)" />
      </>
    )}
    <rect x="42" y="98" width="30" height="52" rx="5" fill={C.man} />
    <rect x="85" y="74" width="30" height="76" rx="5" fill={C.woman} />
    <rect x="128" y="50" width="30" height="100" rx="5" fill={C.accent} />
    <line x1="34" y1="160" x2="166" y2="160" stroke={C.muted} strokeWidth="4" strokeDasharray="6 6" strokeLinecap="round" />
  </svg>
);

const Star: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M12 1.5l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.6 5.6 21.1 7 14l-5.3-5 7.2-.9z" fill={color} />
  </svg>
);

const Wordmark: React.FC<{ size: number; align?: "center" | "left" }> = ({ size, align = "center" }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, letterSpacing: size * 0.03, lineHeight: 1, textAlign: align, whiteSpace: "nowrap" }}>
    <span style={{ color: C.man }}>AMERICA </span>
    <span style={{ color: C.muted, fontWeight: 700 }}>BY THE </span>
    <span style={{ color: C.woman }}>NUMBERS</span>
  </div>
);

/** YouTube avatar 800x800 (shown as a circle). */
export const Avatar: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg, alignItems: "center", justifyContent: "center" }}>
    <Mark size={800} />
    <div style={{ position: "absolute", top: 118, right: 196 }}>
      <Star size={92} color={C.accent} />
    </div>
  </AbsoluteFill>
);

/** Transparent watermark 150x150 for YouTube "branding watermark". */
export const Watermark: React.FC = () => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 150, height: 150, borderRadius: 75, background: "rgba(10,15,29,0.85)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <Mark size={130} withBg={false} />
    </div>
  </AbsoluteFill>
);

/** YouTube banner 2560x1440; all key content inside the 1546x423 TV/mobile safe area. */
export const Banner: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, #16203d 0%, ${C.bg} 60%)` }}>
    {/* faint stripes for desktop-only edges */}
    {Array.from({ length: 13 }).map((_, i) => (
      <div key={i} style={{ position: "absolute", left: 0, right: 0, top: i * (1440 / 13), height: 1440 / 26, background: i % 2 ? "transparent" : "rgba(230,57,86,0.035)" }} />
    ))}
    {/* dotted grid lines */}
    {[420, 560, 880, 1020].map((y) => (
      <div key={y} style={{ position: "absolute", left: 0, right: 0, top: y, height: 2, background: `repeating-linear-gradient(90deg, ${C.line} 0 12px, transparent 12px 22px)` }} />
    ))}
    {/* side bar charts (desktop edges, outside safe area) */}
    {[
      { side: "left" as const, h: [120, 200, 160, 260, 320] },
      { side: "right" as const, h: [300, 240, 280, 180, 130] },
    ].map(({ side, h }) => (
      <div key={side} style={{ position: "absolute", [side]: 150, top: 560, height: 320, display: "flex", alignItems: "flex-end", gap: 22, opacity: 0.55 }}>
        {h.map((v, i) => (
          <div key={i} style={{ width: 54, height: v, borderRadius: 8, background: [C.man, C.woman, C.accent][i % 3], opacity: 0.35 + 0.13 * i }} />
        ))}
      </div>
    ))}
    {/* safe area content */}
    <div style={{ position: "absolute", left: (2560 - 1546) / 2, top: (1440 - 423) / 2, width: 1546, height: 423, display: "flex", alignItems: "center", gap: 44 }}>
      <div style={{ borderRadius: 32, overflow: "hidden", flexShrink: 0, position: "relative" }}>
        <Mark size={230} />
        <div style={{ position: "absolute", top: 30, right: 54 }}>
          <Star size={30} color={C.accent} />
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <Wordmark size={84} align="left" />
        <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 42, color: C.man, marginTop: 24, opacity: 0.92 }}>{BRAND.tagline}</div>
        <div style={{ display: "flex", gap: 18, marginTop: 26 }}>
          {["NEW SHORTS WEEKLY", "REAL DATA · REAL SOURCES"].map((s, i) => (
            <div key={s} style={{ fontFamily: MONO, fontSize: 26, letterSpacing: 4, color: i ? C.muted : C.accent, border: `2px dashed ${i ? C.line : C.accent}`, borderRadius: 10, padding: "10px 18px" }}>
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  </AbsoluteFill>
);

/** End-card/overlay style check: wordmark on a vertical frame (used for social profile previews). */
export const ProfileCard: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #16203d 0%, ${C.bg} 65%)`, alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 50 }}>
    <div style={{ position: "relative" }}>
      <Mark size={420} withBg={false} />
      <div style={{ position: "absolute", top: 60, right: 100 }}>
        <Star size={52} color={C.accent} />
      </div>
    </div>
    <Wordmark size={74} />
    <div style={{ fontFamily: FONT, fontWeight: 600, fontSize: 40, color: C.muted, textAlign: "center", padding: "0 80px" }}>{BRAND.tagline}</div>
  </AbsoluteFill>
);
