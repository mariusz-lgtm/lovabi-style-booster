import React from "react";
import { AbsoluteFill } from "remotion";
import { Mark } from "../brand/Brand";
import { C, FONT, MONO } from "../ui";

// Minutes of work to buy each item: BLS average retail price ÷ average hourly earnings
// (production & nonsupervisory employees, total private). 1980 = annual average;
// 2026 = average of Dec 2025 – Nov 2026. Data pulled from FRED (BLS series).
const ROWS = [
  { item: "Coffee", unit: "1 lb", a: 27.5, b: 17.4 },
  { item: "Gasoline", unit: "1 gallon", a: 10.9, b: 7.3 },
  { item: "Eggs", unit: "1 dozen", a: 7.4, b: 4.3 },
  { item: "Bread", unit: "1 lb", a: 4.5, b: 3.4 },
  { item: "Bananas", unit: "1 lb", a: 3.0, b: 1.2 },
];
const MAX = 28;
const BAR_W = 470;

const Bar: React.FC<{ v: number; color: string }> = ({ v, color }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, height: 38 }}>
    <div style={{ width: (v / MAX) * BAR_W, height: 28, background: color, borderRadius: 6 }} />
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color }}>{v.toFixed(1)}<span style={{ fontSize: 20, fontWeight: 700, marginLeft: 5 }}>min</span></div>
  </div>
);

export const GroceriesMinutes: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, ${C.bg2} 0%, ${C.bg} 70%)`, padding: "70px 80px", fontFamily: FONT }}>
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <Mark size={56} withBg={false} />
      <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: 6, color: C.muted }}>AMERICA BY THE NUMBERS</div>
    </div>

    <div style={{ marginTop: 50, fontWeight: 900, fontSize: 68, lineHeight: 1.05, color: C.man }}>
      Groceries got <span style={{ color: C.accent }}>cheaper</span> since 1980.
    </div>
    <div style={{ marginTop: 18, fontWeight: 600, fontSize: 32, color: C.muted, lineHeight: 1.3 }}>
      Measured in minutes of work for the average worker.
    </div>

    <div style={{ marginTop: 34, display: "flex", gap: 28 }}>
      <Legend color={C.man} text="1980" />
      <Legend color={C.woman} text="2026" />
    </div>

    <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 26 }}>
      {ROWS.map((r) => (
        <div key={r.item} style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 240 }}>
            <div style={{ fontWeight: 800, fontSize: 36, color: C.man }}>{r.item}</div>
            <div style={{ fontWeight: 600, fontSize: 22, color: C.muted, marginTop: 2 }}>{r.unit}</div>
          </div>
          <div>
            <Bar v={r.a} color={C.man} />
            <Bar v={r.b} color={C.woman} />
          </div>
        </div>
      ))}
    </div>

    <div style={{ position: "absolute", left: 80, right: 80, bottom: 140, border: `3px dashed ${C.accent}`, borderRadius: 14, padding: "16px 22px", color: C.accent, fontWeight: 800, fontSize: 28 }}>
      Exception: ground beef. 9.1 → 12.6 min per lb (1984 → 2026)
    </div>

    <div style={{ position: "absolute", left: 80, right: 80, bottom: 56, fontSize: 19, color: C.muted, lineHeight: 1.4 }}>
      Source: U.S. Bureau of Labor Statistics — average retail prices (CPI) ÷ average hourly earnings of production &amp; nonsupervisory employees. 1980 annual avg vs Dec 2025–Nov 2026 avg.
    </div>
  </AbsoluteFill>
);

const Legend: React.FC<{ color: string; text: string }> = ({ color, text }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <div style={{ width: 26, height: 26, borderRadius: 6, background: color }} />
    <div style={{ fontWeight: 800, fontSize: 26, color: C.man, letterSpacing: 2 }}>{text}</div>
  </div>
);
