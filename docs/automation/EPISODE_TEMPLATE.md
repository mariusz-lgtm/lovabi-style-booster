# Szablon odcinka

## A. Szablon (skopiuj do `episodes/<slug>/spec.md`)

```markdown
# <Tytuł odcinka>
slug: <slug>
theme: <A> vs <B>          # np. 1995 vs TODAY
side_a: { label: "1995", color: "#FFFFFF" }
side_b: { label: "TODAY", color: "#E63956" }

## Data
| # | Scene | Metric | A | B | Years | Basis | Source | Verified |
|---|---|---|---|---|---|---|---|---|
| 1 | PAYCHECK | median household income | $34,076 | $83,730 | 1995 / 2024 | nominal; +28% real | Census, Income in the U.S. | yes |

## Script
<pełny tekst lektora, liczby słownie>

## Scene plan
| Scene | Starts at word | Chart type | On-screen values | Tag | Source line |
|---|---|---|---|---|---|

## Metadata
title:
description:
pinned_comment:
tags:
tiktok_caption:
```

## B. Proponowany `spec.json` (do przyszłej uniwersalnej kompozycji)

```json
{
  "slug": "v1995",
  "title": ["AMERICA", "1995", "VS", "TODAY"],
  "sides": { "a": { "label": "1995", "color": "#FFFFFF" }, "b": { "label": "TODAY", "color": "#E63956" } },
  "voiceover": "v1995/vo.mp3",
  "words": "v1995/words.json",
  "scenes": [
    { "type": "hook", "at": "americans", "lines": ["PAYCHECKS", "↑ HIGHER THAN EVER", "FEELS LIKE", "HARDER?"] },
    { "type": "question", "at": "was", "text": "WAS LIFE BETTER?" },
    { "type": "stack", "at": "let's", "n": "01", "title": "PAYCHECK", "sub": "median household income · per year",
      "a": { "value": 34076, "format": "$K", "at": "thirty-four" },
      "b": { "value": 83730, "format": "$K", "at": "eighty-four" },
      "tag": { "text": "+28% AFTER INFLATION", "at": "twenty-eight" },
      "source": "U.S. Census Bureau (1995: $34,076 · 2024: $83,730)" },
    { "type": "bars", "at": "college", "n": "03", "title": "COLLEGE", "sub": "public 4-year tuition · in today's dollars",
      "a": { "value": 5940, "at": "six" }, "b": { "value": 11950, "at": "twelve" },
      "tag": { "text": "2× AFTER INFLATION", "at": "doubled" },
      "source": "College Board, Trends in College Pricing 2025" },
    { "type": "cta", "at": ["so", "less"], "question": "BETTER IN 1995?" }
  ]
}
```

Pole `"at"` to słowo z `words.json`, od którego zaczyna się scena albo element. Para `["so", "less"]` oznacza pierwsze „so” po „less”.

---

## C. Wypełniony przykład: America 1995 vs Today

### Dane
| # | Scena | Miara | 1995 | Dziś | Lata | Źródło |
|---|---|---|---|---|---|---|
| 1 | PAYCHECK | mediana dochodu gospodarstwa | $34,076 | $83,730 | 1995 / 2024 | U.S. Census Bureau; +28% realnie |
| 2 | HOUSE | mediana ceny sprzedanego domu | ~$134K | ~$405K | Q2 1995 / Q3 2025 | Census/HUD via FRED; 3.9 → 4.8 rocznych dochodów |
| 3 | COLLEGE | czesne, publiczna uczelnia 4-letnia, w dolarach z dziś | $5,940 | $11,950 | 1995-96 / 2025-26 | College Board, Trends in College Pricing 2025 |
| 4 | FIRST MARRIAGE | mediana wieku, mężczyźni / kobiety | 26.7 / 24.5 | 30.2 / 28.6 | 1994 / 2024 | U.S. Census Bureau |
| 5 | LIFE EXPECTANCY | oczekiwana długość życia | 75.8 | 79.0 | 1995 / 2024 | CDC NCHS |
| 6 | MINIMUM WAGE | federalna płaca minimalna | $4.25 (= $8.75 dziś) | $7.25 | 1995 / 2024 | DOL; BLS CPI-U 152.4 → 313.689; −17% siły nabywczej |

### Skrypt (183 słowa, 71 s po ×1.07)
> America in 1995 versus America today. By the numbers. Americans earn more than ever... so why does everything feel harder? Was life better in 1995? You decide at the end. Let's start with the paycheck. In 1995, the typical household made thirty-four thousand dollars a year. Today... almost eighty-four thousand. Even after inflation, that's twenty-eight percent more. But look at houses. The typical home sold for about one hundred thirty-four thousand dollars. Today... over four hundred thousand. That's almost five years of income, instead of four. College? A year at a public university cost about six thousand dollars, in today's money. Now it's twelve. It doubled. No wonder we're waiting longer. In the mid-nineties, men married at twenty-seven, and women at twenty-four and a half. Today... thirty, and almost twenty-nine. The good news? We live longer. Life expectancy went from seventy-five point eight... to seventy-nine. But here's the twist. The minimum wage was four twenty-five. Today it's seven twenty-five. Adjusted for inflation... it's worth less than it was in 1995. So... was life better in 1995? Tell me in the comments.

### Mapa scen (słowo startowe → scena)
title 0 · hook „americans” · question „was” · pay „let's” · house „but” · college „college” · marriage „no” · life „the” po „twenty-nine” · wage „but” po „seventy-nine” · cta „so” po „less”

### Metadane
**Tytuł:** America in 1995 vs Today 🇺🇸 Was Life Really Better?

**Opis:**
```
Was life in America better in 1995? Let's look at the numbers.

💵 Median household income: $34K → $84K (+28% after inflation)
🏠 Median home price: $134K → $405K (3.9 → 4.8 years of income)
🎓 Public 4-year tuition (today's $): $5,940 → $11,950 — doubled
💍 Median age at first marriage: men 26.7 → 30.2, women 24.5 → 28.6
❤️ Life expectancy: 75.8 → 79.0 years
⏱️ Federal minimum wage: $4.25 → $7.25 — but $4.25 in 1995 is worth $8.75 today (−17% buying power)

So… was life better in 1995? Tell us in the comments 👇

📊 Sources:
• Income: U.S. Census Bureau, Income in the United States (1995: $34,076; 2024: $83,730)
• Home prices: U.S. Census Bureau / HUD, Median Sales Price of Houses Sold (via FRED), Q2 1995 vs Q3 2025
• Tuition: College Board, Trends in College Pricing 2025 (1995-96 vs 2025-26, inflation-adjusted)
• Marriage age: U.S. Census Bureau, Estimated Median Age at First Marriage (1994 vs 2024)
• Life expectancy: CDC, National Center for Health Statistics (1995 vs 2024)
• Minimum wage: U.S. Department of Labor; inflation via BLS CPI-U (152.4 → 313.689)

#Shorts #America #1995 #USA #Economy #CostOfLiving #Data #AmericaByTheNumbers
```

**Przypięty komentarz:** Which number surprised you most — the house price, college, or the minimum wage? 🏠🎓💵

**Tagi:** america 1995 vs today, 1995 vs 2025, cost of living, was life better in the 90s, us economy, median income, house prices, minimum wage, college tuition, america by the numbers
