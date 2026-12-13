# 10 grafik: opisy do postów

Format 1080×1350 (4:5) pasuje do Facebooka, Instagrama, Threads i LinkedIn. Na X też działa.
Każdy opis ma: hak w pierwszej linii, 2–4 linie kontekstu, pytanie do ludzi, źródło i hashtagi.
Na X wklej tylko pierwszą linię, pytanie i 1–2 hashtagi.

Liczby: policzone z serii BLS, BEA, Census, Treasury i Freddie Mac pobranych przez FRED 13.12.2026. Obliczenia i CSV są w `docs/research/`.
Kod grafik: `video/src/graphics/` (dane w `data.json`). Render: `npx remotion still src/index.ts G-<id> out/graphics/<id>.png`.

---

## 01 · Groceries in minutes of work (`01-groceries-minutes.png`)
```
Groceries got CHEAPER since 1980 — if you measure them in minutes of work. 🛒

A dozen eggs took 7.4 minutes of work in 1980. Today: 4.3.
A gallon of gas: 10.9 → 7.3 minutes. Coffee: 27.5 → 17.4.
The one big exception? Ground beef — 9.1 → 12.6 minutes per pound.

Does this match what you see at the checkout? 👇

Source: U.S. Bureau of Labor Statistics (average retail prices ÷ average hourly earnings, production & nonsupervisory workers).
#economy #groceries #inflation #costofliving #data #americabythenumbers
```

## 02 · A home in years of work (`02-house-years.png`)
```
In 1965, a home cost 3.7 years of work. Today: 6.4. 🏠

That's the median home price divided by a full year of average pay.
The peak wasn't today. It was 2005 (7.1 years), right before the housing crash.

How many years of pay would YOUR first home cost? 👇

Source: Census/HUD median sales price of houses sold; BLS average hourly earnings × 2,080 hours.
#housing #realestate #homeownership #economy #data #americabythenumbers
```

## 03 · Minimum wage in today's dollars (`03-min-wage.png`)
```
The 1968 minimum wage was $1.60. In today's money, that's $15.28. 💵

Today's federal minimum wage is $7.25, and it hasn't changed since July 2009.
After inflation, it's the lowest it has been in this chart.

Should the federal minimum wage go up? 👇

Source: U.S. Department of Labor; adjusted with BLS CPI-U.
#minimumwage #wages #inflation #economy #data #americabythenumbers
```

## 04 · Real wages since 1973 (`04-real-wage.png`)
```
After inflation, the average American worker earns just 4.5% more per hour than in 1973. 📉📈

$30.95 an hour in 1973 (in today's dollars).
It fell to $25.40 by 1995.
Today: $32.34.

Note: this is hourly pay only. Benefits like health insurance aren't included, and those grew a lot.

Did your paycheck keep up? 👇

Source: BLS average hourly earnings of production & nonsupervisory employees, adjusted with CPI-U.
#wages #paycheck #inflation #economy #data #americabythenumbers
```

## 05 · Productivity vs pay (`05-productivity-pay.png`)
```
Since 1973, American workers produce 2.6× more per hour. Their real pay (including benefits) rose 1.65×. ⚙️

Until the early '70s, the two lines moved together.
Then they split, and the gap keeps growing.

Where did the difference go? 👇

Source: BLS nonfarm business sector, labor productivity and real hourly compensation (index, 1973 = 100).
#productivity #wages #economy #workers #data #americabythenumbers
```

## 06 · Mortgage payment vs income (`06-mortgage.png`)
```
Plot twist: buying a home was HARDER in 1984 than it is today. 🏡

The mortgage on a median home ate 40% of the median household's income in 1984, when rates averaged 13.9%.
In 2021, with 3% rates: 22%.
Today: 28.5%.

Would you take 1984 prices with 1984 interest rates? 👇

Assumptions: 20% down, 30-year fixed, principal + interest only.
Source: Census/HUD median home price, Freddie Mac 30-year mortgage rate, Census median household income.
#mortgage #housing #interestrates #realestate #data #americabythenumbers
```

## 07 · Saving rate (`07-saving.png`)
```
Americans save about a third of what they did in 1975. 🐷

1975: 13.4% of disposable income.
2005: just 2.2%.
Today: 4.6%.
(The 2020 spike? Lockdowns and stimulus checks.)

What makes saving harder today, prices or habits? 👇

Source: U.S. Bureau of Economic Analysis, personal saving rate.
#savings #personalfinance #money #economy #data #americabythenumbers
```

## 08 · Men vs women in the workforce (`08-workforce.png`)
```
Since 1948, men have been leaving the workforce while women joined it. 👔👩‍💼

Men: 86.6% → 67.2% working or looking for work.
Women: 32.7% → 56.9%.
Women's participation peaked in 1999 at 60%.

What's behind the drop for men? 👇

Source: BLS Current Population Survey, labor force participation rate (adults 16+).
#workforce #jobs #women #men #economy #data #americabythenumbers
```

## 09 · Gender pay gap (`09-pay-gap.png`)
```
In 1979, women earned 62¢ for every $1 a man earned. Today: 82¢. ⚖️

Most of that progress happened before 2005, when it was already 81¢.
Since then, the gap has barely moved.

Why did progress stall? 👇

Source: BLS Current Population Survey, median usual weekly earnings of full-time wage & salary workers, women vs men. (Medians, not equal pay for the same job.)
#paygap #women #equalpay #wages #data #americabythenumbers
```

## 10 · Federal debt per American (`10-debt.png`)
```
Your share of the federal debt: about $115,000. 🧾

That's total public debt divided by every man, woman and child in the U.S.
In 1980, it was $15,847 per person (in today's dollars).
That's more than 7× higher, after inflation.

Should this worry us? 👇

Source: U.S. Treasury total public debt ÷ Census population; adjusted with BLS CPI-U.
#nationaldebt #debt #economy #government #data #americabythenumbers
```

---

### Rekomendowana kolejność publikacji
Najpierw grafiki z najmocniejszym zaskoczeniem: 01 → 06 → 03 → 10 → 05 → 02 → 08 → 04 → 07 → 09.
Tematy płacowe (03, 04, 05) przeplataj innymi.
Grafika 09 wywoła najwięcej sporów, więc moderuj komentarze.
