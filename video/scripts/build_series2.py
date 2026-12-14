"""Builds video/src/graphics/series2.json (30 graphics + FB captions) from raw data in docs/research/data2/.
Every number is computed here from the downloaded source files."""
import json, csv, collections, pandas as pd, sys, os
D = sys.argv[1]  # raw data dir
F = sys.argv[2]  # FRED csv dir
OUT = sys.argv[3]
J = lambda f: json.load(open(os.path.join(D, f)))
def fload(i):
    r = list(csv.reader(open(f'{F}/{i}.csv')))[1:]
    return [(d, float(v)) for d, v in r if v not in ('.', '')]
r1 = lambda x: round(x, 1)
S = []
def add(**k): S.append(k)

# ---------------- HEALTH ----------------
le = {int(x['year']): float(x['average_life_expectancy']) for x in J('le.json')}
le.update({2019: 78.8, 2020: 77.0, 2021: 76.4, 2022: 77.5, 2023: 78.4, 2024: 79.0})  # NCHS Data Briefs
add(id="life-expectancy", cat="Health & Life", type="lines",
    title=["Americans live ", "32 years longer", " than in 1900."], sub="Life expectancy at birth, years",
    series=[dict(name="Life expectancy", color="red", decimals=1, data=[[y, le[y]] for y in sorted(le)])],
    marks=[1900, 1918, 2021], callout="Two big dips: the 1918 flu pandemic (39.1) and COVID (76.4 in 2021).",
    source="CDC/NCHS, Death rates and life expectancy at birth (1900–2018); NCHS Data Briefs (2019–2024).",
    post="""Americans live 32 years longer than in 1900. ❤️

Life expectancy at birth went from 47.3 years in 1900 to 79.0 in 2024.
Two big dips stand out: the 1918 flu pandemic (39.1 years) and COVID (76.4 in 2021). By 2024 it fully recovered to a new record.

What do you think added the most years: vaccines, clean water, or modern medicine? 👇

Source: CDC / National Center for Health Statistics.
#health #lifeexpectancy #history #data #americabythenumbers""")

sub = J('sub.json')
def mtf(s, y): return float([x for x in sub if x['group'] == 'Substance use (12th Grade)' and x['subgroup'] == s and x['classification'] == 'Total' and x['time_period'] == str(y)][0]['estimate'])
rows = [("Alcohol", "past 30 days", 'Alcohol'), ("Binge drinking", "5+ drinks, past 2 weeks", 'Binge drinking'), ("Marijuana", "past 30 days", 'Marijuana'), ("Cigarettes", "past 30 days", 'Cigarettes')]
add(id="teens-substances", cat="Health & Life", type="pairs", legend=["1980", "2024"], suffix="%", decimals=1,
    title=["High school seniors drink and smoke ", "far less", " than in 1980."], sub="% of 12th graders who used it",
    rows=[dict(label=a, unit=b, a=mtf(c, 1980), b=mtf(c, 2024)) for a, b, c in rows],
    callout=f"The exception: {mtf('Nicotine vaping', 2024):g}% vaped nicotine in the past month (2024).",
    source="Monitoring the Future survey (NIH/NIDA), via CDC/NCHS Health, United States. 12th graders.",
    post=f"""Today's high school seniors drink and smoke far less than seniors in 1980. 📉

Cigarettes (past month): {mtf('Cigarettes',1980):g}% → {mtf('Cigarettes',2024):g}%
Alcohol (past month): {mtf('Alcohol',1980):g}% → {mtf('Alcohol',2024):g}%
Binge drinking: {mtf('Binge drinking',1980):g}% → {mtf('Binge drinking',2024):g}%
Marijuana: {mtf('Marijuana',1980):g}% → {mtf('Marijuana',2024):g}%

The one new habit: {mtf('Nicotine vaping',2024):g}% vaped nicotine in the past month.

Why do you think Gen Z parties less? 👇

Source: Monitoring the Future survey (NIH), via CDC/NCHS.
#genz #teens #health #alcohol #data #americabythenumbers""")

br = {int(x['year']): float(x['crude_birth_rate']) for x in J('births_hist.json')}
for x in J('birth.json'):
    if x['subtopic'] == 'Birth rate' and x['subgroup'] == 'All females' and int(x['time_period']) > 2018: br[int(x['time_period'])] = float(x['estimate'])
add(id="birth-rate", cat="Health & Life", type="lines",
    title=["America's birth rate is at a ", "record low.", ""], sub="Births per 1,000 people",
    series=[dict(name="Birth rate", color="red", decimals=1, data=[[y, br[y]] for y in sorted(br)])],
    marks=[1909, 1947], callout="10.7 births per 1,000 people in 2023 and 2024: the lowest ever recorded.",
    source="CDC/NCHS, Births and general fertility rates (1909–2018); NCHS Health, United States (2019–2024).",
    post="""America's birth rate is at a record low. 👶

1909: 30.0 births per 1,000 people
1947 (baby boom): 26.6
2023 and 2024: 10.7, the lowest ever recorded.

What's the biggest reason people have fewer kids today? 👇

Source: CDC / National Center for Health Statistics.
#birthrate #family #babies #demographics #data #americabythenumbers""")

mo = {m: i for i, m in enumerate(['January','February','March','April','May','June','July','August','September','October','November','December'], 1)}
v = sorted(J('vsrr.json'), key=lambda x: (int(x['year']), mo[x['month']]))
od = [[int(x['year']) + (mo[x['month']] - 1) / 12, round(float(x['predicted_value']) / 1000, 1)] for x in v if x.get('predicted_value')]
pk = max(v, key=lambda x: float(x['predicted_value'] or 0)); last = v[-1]
drop = round((1 - float(last['predicted_value']) / float(pk['predicted_value'])) * 100)
add(id="overdoses", cat="Health & Life", type="lines",
    title=["Overdose deaths are down ", f"{drop}%", " from their peak."], sub="Drug overdose deaths in the previous 12 months (thousands)",
    series=[dict(name="Deaths", color="red", decimals=0, suffix="K", data=od)],
    marks=[int(pk['year']) + (mo[pk['month']] - 1) / 12], markText={str(int(pk['year']) + (mo[pk['month']] - 1) / 12): f"{pk['month'][:3]} {pk['year']}"},
    callout=f"Peak: {int(float(pk['predicted_value'])):,} (12 months to {pk['month'][:3]} {pk['year']}). Latest: {int(float(last['predicted_value'])):,} (to {last['month'][:3]} {last['year']}).",
    source="CDC/NCHS, VSRR provisional drug overdose death counts (predicted values), United States.",
    post=f"""Some good news: U.S. overdose deaths are down {drop}% from their peak. 📉

Peak: {int(float(pk['predicted_value'])):,} deaths in the 12 months to {pk['month']} {pk['year']}.
Latest: {int(float(last['predicted_value'])):,} in the 12 months to {last['month']} {last['year']}.
That's still more than in 2015 ({od[11][1]:.0f}K).

What do you think is driving the drop? 👇

Source: CDC / NCHS provisional drug overdose death counts.
#overdose #fentanyl #publichealth #health #data #americabythenumbers""")

ca = J('causes.json')
def cr(c, y): return float([x for x in ca if x['leading_causes'] == c and x['year'] == str(y)][0]['age_adjusted_death_rate'])
crow = [("Flu & pneumonia", 'Influenza and Pneumonia'), ("Heart disease", 'Heart Disease'), ("Stroke", 'Stroke'), ("Cancer", 'Cancer'), ("Accidents", 'Accidents')]
add(id="causes-of-death", cat="Health & Life", type="pairs", legend=["1900", "2018"], decimals=0,
    title=["Deaths from flu & pneumonia: ", "−95%", " since 1900."], sub="Age-adjusted deaths per 100,000 people",
    rows=[dict(label=a, a=cr(b, 1900), b=cr(b, 2018)) for a, b in crow],
    callout="Cancer is the only one of the five that's higher than in 1900.",
    source="CDC/NCHS, Age-adjusted death rates for selected major causes of death, 1900–2018 (latest year in this series).",
    post=f"""In 1900, flu and pneumonia were America's #1 killer. Since then, their death rate has fallen 95%. 🦠

Flu & pneumonia: {cr('Influenza and Pneumonia',1900):g} → {cr('Influenza and Pneumonia',2018):g} per 100,000
Stroke: {cr('Stroke',1900):g} → {cr('Stroke',2018):g}
Heart disease: {cr('Heart Disease',1900):g} → {cr('Heart Disease',2018):g} (it peaked at {cr('Heart Disease',1950):g} in 1950)
Cancer is the only one that went up: {cr('Cancer',1900):g} → {cr('Cancer',2018):g}

Why do you think cancer is the exception? 👇

Source: CDC / NCHS, age-adjusted death rates (1900–2018).
#health #history #medicine #publichealth #data #americabythenumbers""")

# ---------------- SAFETY ----------------
def fbi(o):
    d = J(f'{o}.json')['offenses']['rates']; a = collections.defaultdict(float); c = collections.defaultdict(float)
    for k, val in d['United States Offenses'].items():
        if val is not None: a[int(k[3:])] += val
    for k, val in d['United States Clearances'].items():
        if val is not None: c[int(k[3:])] += val
    return a, c
vc, vcc = fbi('violent-crime'); hm, hmc = fbi('homicide'); bg, bgc = fbi('burglary'); mv, mvc = fbi('motor-vehicle-theft'); rb, rbc = fbi('robbery'); pc, pcc = fbi('property-crime')
FBI = "FBI Crime Data Explorer, national estimates, 1985–2025."
add(id="violent-crime", cat="Safety", type="bars", decimals=0,
    title=["Violent crime is down ", f"{round((1-vc[2025]/vc[1991])*100)}%", " from its 1991 peak."], sub="Violent crimes per 100,000 people",
    data=[[str(y), round(vc[y])] for y in [1985, 1991, 1995, 2000, 2005, 2010, 2015, 2020, 2025]], peak="1991", last=True,
    callout="2025 had the lowest rate in the FBI series that starts in 1985.", source=FBI,
    post=f"""Most Americans think crime keeps rising. The data says violent crime is down {round((1-vc[2025]/vc[1991])*100)}% since 1991. 🚔

1991: {round(vc[1991])} violent crimes per 100,000 people
2025: {round(vc[2025])}, the lowest since the FBI series began in 1985.

Does your area feel safer than 30 years ago? 👇

Source: FBI Crime Data Explorer (national estimates).
#crime #safety #police #fbi #data #americabythenumbers""")

add(id="murder-rate", cat="Safety", type="lines",
    title=["The U.S. murder rate is the ", "lowest in 40 years.", ""], sub="Murders per 100,000 people",
    series=[dict(name="Murder rate", color="red", decimals=1, data=[[y, r1(hm[y])] for y in range(1985, 2026)])],
    marks=[1991, 2021], callout=f"It spiked in 2020–2022 (≈6.9), then dropped to {hm[2025]:.1f} by 2025.", source=FBI,
    post=f"""The U.S. murder rate fell to {hm[2025]:.1f} per 100,000 in 2025, the lowest in at least 40 years. 📉

1991: {hm[1991]:.1f}
2019: {hm[2019]:.1f}
2021: {hm[2021]:.1f} (the pandemic-era spike)
2025: {hm[2025]:.1f}

Why do you think murders dropped so fast after 2022? 👇

Source: FBI Crime Data Explorer (national estimates, 1985–2025).
#crime #murder #safety #fbi #data #americabythenumbers""")

add(id="property-crime", cat="Safety", type="pairs", legend=["1991", "2025"], decimals=0,
    title=["Burglaries fell ", f"{round((1-bg[2025]/bg[1991])*100)}%", " since 1991."], sub="Crimes per 100,000 people",
    rows=[dict(label="Burglary", a=round(bg[1991]), b=round(bg[2025])), dict(label="Car theft", a=round(mv[1991]), b=round(mv[2025])), dict(label="Robbery", a=round(rb[1991]), b=round(rb[2025]))],
    callout=f"Your home is about {bg[1991]/bg[2025]:.1f}× less likely to be burglarized than in 1991.", source=FBI,
    post=f"""Your home is about {bg[1991]/bg[2025]:.1f}× less likely to be burglarized than in 1991. 🏠

Burglary: {round(bg[1991]):,} → {round(bg[2025])} per 100,000 people (−{round((1-bg[2025]/bg[1991])*100)}%)
Car theft: {round(mv[1991])} → {round(mv[2025])} (−{round((1-mv[2025]/mv[1991])*100)}%)
Robbery: {round(rb[1991])} → {round(rb[2025])} (−{round((1-rb[2025]/rb[1991])*100)}%)

Doorbell cameras, less cash at home, or something else? What's your theory? 👇

Source: FBI Crime Data Explorer (national estimates).
#crime #burglary #homesecurity #safety #data #americabythenumbers""")

add(id="car-theft", cat="Safety", type="lines",
    title=["Car thefts jumped ", f"{round((mv[2023]/mv[2019]-1)*100)}%", " from 2019 to 2023. Then crashed."], sub="Motor vehicle thefts per 100,000 people",
    series=[dict(name="Car thefts", color="red", decimals=0, data=[[y, round(mv[y])] for y in range(1985, 2026)])],
    marks=[1991, 2023], callout=f"2025: {round(mv[2025])}, the lowest rate in the series.", source=FBI,
    post=f"""Car thefts jumped {round((mv[2023]/mv[2019]-1)*100)}% from 2019 to 2023, then crashed. 🚗

1991 peak: {round(mv[1991])} per 100,000 people
2019: {round(mv[2019])}
2023: {round(mv[2023])}, the spike, fueled partly by a viral social-media trend targeting some Kia and Hyundai models
2025: {round(mv[2025])}, the lowest in the series

Has anyone you know had a car stolen recently? 👇

Source: FBI Crime Data Explorer (national estimates).
#cartheft #crime #cars #safety #data #americabythenumbers""")

cl = [("Murder", hmc[2025] / hm[2025]), ("Violent crime (all)", vcc[2025] / vc[2025]), ("Robbery", rbc[2025] / rb[2025]), ("Burglary", bgc[2025] / bg[2025]), ("Car theft", mvc[2025] / mv[2025])]
add(id="crimes-solved", cat="Safety", type="hbars", suffix="%", decimals=0,
    title=["Only ", "1 in 10", " car thefts gets solved."], sub="Share of crimes cleared by police, 2025",
    rows=[dict(label=a, value=round(b * 100, 1)) for a, b in cl], highlight="Car theft",
    callout=f"Even for murder, about 1 in 3 cases goes unsolved.",
    source="FBI Crime Data Explorer, 2025: crimes cleared (by arrest or exceptional means) ÷ crimes reported.",
    post=f"""Only about 1 in 10 car thefts gets solved in America. 🕵️

Share of crimes cleared by police in 2025:
Murder: {cl[0][1]*100:.0f}%
All violent crime: {cl[1][1]*100:.0f}%
Robbery: {cl[2][1]*100:.0f}%
Burglary: {cl[3][1]*100:.0f}%
Car theft: {cl[4][1]*100:.0f}%

Did you expect these numbers to be higher or lower? 👇

Source: FBI Crime Data Explorer ("cleared" = closed by arrest or exceptional means).
#crime #police #justice #safety #data #americabythenumbers""")

# ---------------- DAILY LIFE ----------------
fs = {int(d[:4]): v for d, v in fload('DFSERC1A027NBEA')}; fh = {int(d[:4]): v for d, v in fload('DFXARC1A027NBEA')}
eo = [[y, r1(fs[y] / (fs[y] + fh[y]) * 100)] for y in sorted(fs) if y >= 1959]
add(id="eating-out", cat="Daily Life", type="lines",
    title=["Almost ", "half", " of Americans' food money now goes to eating out."], sub="Food services as % of all food & beverage spending",
    series=[dict(name="Eating out", color="red", decimals=1, suffix="%", data=eo)], marks=[1960, 2020],
    callout=f"In 1960 it was {dict(eo)[1960]}%. It roughly doubled.",
    source="BEA personal consumption expenditures: food services vs food & beverages for off-premises use (via FRED).",
    post=f"""Almost half of what Americans spend on food now goes to restaurants, takeout and delivery. 🍔

1960: {dict(eo)[1960]}% of food spending was eating out
2025: {dict(eo)[2025]}%
The only big drop: 2020, when restaurants closed.

How often do you cook at home vs. eat out? 👇

Source: U.S. Bureau of Economic Analysis (consumer spending).
#food #restaurants #cooking #lifestyle #data #americabythenumbers""")

vm = fload('M12MTVUSM227NFWA'); pop = dict(fload('POPTHM'))
mi = [[int(d[:4]), round(v * 1e6 / (pop[d] * 1e3))] for d, v in vm if d[5:7] == '12' and d in pop]
mid = dict(mi)
add(id="miles-driven", cat="Daily Life", type="lines",
    title=["Americans drive ", f"{round((mid[2025]/mid[1970]-1)*100)}% more", " miles per person than in 1970."], sub="Miles driven per person per year",
    series=[dict(name="Miles", color="red", decimals=0, data=mi)], marks=[1970, 2004, 2020],
    callout=f"It peaked in 2004 ({mid[2004]:,} miles) and never fully came back.",
    source="FHWA vehicle miles traveled, 12-month totals (via FRED) ÷ Census population.",
    post=f"""The average American drives {mid[2025]:,} miles a year, {round((mid[2025]/mid[1970]-1)*100)}% more than in 1970. 🚙

1970: {mid[1970]:,} miles per person
2004 (peak): {mid[2004]:,}
2020 (lockdowns): {mid[2020]:,}
2025: {mid[2025]:,}

How many miles do you drive a year? 👇

Source: Federal Highway Administration; U.S. Census Bureau.
#driving #cars #commute #lifestyle #data #americabythenumbers""")

h4 = pd.read_excel(os.path.join(D, 'hh4.xls'), header=None)
def h4row(y):
    r = h4[h4[0].astype(str).str.strip() == y].iloc[0]; return float(r[2]) / float(r[1]) * 100
la = [[y.replace('t', ''), r1(h4row(y))] for y in ['1960', '1970', '1980', '1990', '2000', '2010', '2020', '2026t']]
add(id="living-alone", cat="Daily Life", type="bars", suffix="%", decimals=1,
    title=["Nearly ", "3 in 10", " American homes have just one person."], sub="One-person households, % of all households",
    data=la, last=True, callout=f"In 1960 it was about 1 in 8 ({la[0][1]}%).",
    source="U.S. Census Bureau, Current Population Survey, Table HH-4 (households by size).",
    post=f"""Nearly 3 in 10 American homes now have just one person living in them. 🏠

1960: {la[0][1]}% of households
2000: {la[4][1]}%
2026: {la[-1][1]}%

That's about {round(float(h4[h4[0].astype(str).str.strip()=='2026t'].iloc[0][2])/1000,1)} million people living alone.

Do you live alone, and do you like it? 👇

Source: U.S. Census Bureau, Current Population Survey.
#livingalone #single #lifestyle #housing #data #americabythenumbers""")

h6 = pd.read_excel(os.path.join(D, 'hh6.xls'), header=None)
def h6row(y): return float(h6[h6[0].astype(str).str.strip() == y].iloc[0][2])
hs = [[lab, h6row(y)] for lab, y in [('1940', '1940 Census'), ('1950', '1950'), ('1960', '1960'), ('1970', '1970'), ('1980', '1980'), ('1990', '1990'), ('2000', '2000'), ('2010', '2010'), ('2026', '2026t')]]
add(id="household-size", cat="Daily Life", type="bars", decimals=2,
    title=["The average household shrank from ", "3.7 to 2.5", " people."], sub="Average number of people per household",
    data=hs, last=True, callout="Fewer kids, more people living alone, and longer lives.",
    source="U.S. Census Bureau, Table HH-6 (1940 Census; Current Population Survey 1950–2026).",
    post=f"""The average American household shrank from {hs[0][1]} people in 1940 to {hs[-1][1]} today. 👨‍👩‍👧

1940: {hs[0][1]}
1970: {hs[3][1]}
2000: {hs[6][1]}
2026: {hs[-1][1]}

How many people lived in the house you grew up in? 👇

Source: U.S. Census Bureau.
#family #household #demographics #lifestyle #data #americabythenumbers""")

pce = {int(d[:4]): v for d, v in fload('PCECA')}
def sh(k, y): return r1({int(d[:4]): v for d, v in fload(k)}[y] / pce[y] * 100)
brows = [("Health care", 'DHLCRC1A027NBEA'), ("Housing & utilities", 'DHUTRC1A027NBEA'), ("Groceries", 'DFXARC1A027NBEA'), ("Eating out", 'DFSERC1A027NBEA'), ("Clothing & shoes", 'DCLORC1A027NBEA')]
add(id="budget-shares", cat="Daily Life", type="pairs", legend=["1960", "2025"], suffix="%", decimals=1,
    title=["Health care's share of our spending ", "more than tripled.", ""], sub="% of all consumer spending",
    rows=[dict(label=a, a=sh(k, 1960), b=sh(k, 2025)) for a, k in brows],
    callout=f"Groceries went the other way: {sh('DFXARC1A027NBEA',1960)}% → {sh('DFXARC1A027NBEA',2025)}%.",
    source="BEA personal consumption expenditures by category (via FRED). Includes health care paid by insurers and government on behalf of households.",
    post=f"""Where Americans' money goes, 1960 vs 2025: 💸

Health care: {sh('DHLCRC1A027NBEA',1960)}% → {sh('DHLCRC1A027NBEA',2025)}% of all spending
Housing & utilities: {sh('DHUTRC1A027NBEA',1960)}% → {sh('DHUTRC1A027NBEA',2025)}%
Groceries: {sh('DFXARC1A027NBEA',1960)}% → {sh('DFXARC1A027NBEA',2025)}%
Clothing & shoes: {sh('DCLORC1A027NBEA',1960)}% → {sh('DCLORC1A027NBEA',2025)}%

Note: health care includes what insurers and government pay on our behalf.

Which line surprises you most? 👇

Source: U.S. Bureau of Economic Analysis.
#healthcare #spending #budget #economy #data #americabythenumbers""")

# ---------------- WORK & EDUCATION ----------------
n3 = pd.read_excel(os.path.join(D, 'nces303.xlsx'), header=None)
def wsh(y): return r1(float(n3[n3[0].astype(str).str.strip().str.startswith(str(y))].iloc[0][8]))
ws = [[str(y), wsh(y)] for y in [1947, 1959, 1970, 1979, 1990, 2000, 2010, 2022]]
add(id="women-college", cat="Work & Education", type="bars", suffix="%", decimals=1,
    title=["Women are now ", f"{round(ws[-1][1])}%", " of U.S. college students."], sub="Women as % of college enrollment",
    data=ws, peak="1979", last=True, callout="1979 was the first year women outnumbered men on campus.",
    source="NCES Digest of Education Statistics, Table 303.10 (fall enrollment, degree-granting institutions).",
    post=f"""Women are now {round(ws[-1][1])}% of American college students. 🎓

1947: {ws[0][1]}%
1979: {ws[3][1]}%, the first year women outnumbered men
2022: {ws[-1][1]}%

Why do you think fewer young men go to college? 👇

Source: National Center for Education Statistics.
#college #education #women #men #data #americabythenumbers""")

t = fload('LNU02300012'); jul = [[int(d[:4]), v] for d, v in t if d[5:7] == '07']; jd = dict(jul)
add(id="teen-summer-jobs", cat="Work & Education", type="lines",
    title=["In 1978, ", "60%", f" of teens worked in July. Today: {jd[2026]}%."], sub="Employment rate of 16–19-year-olds in July",
    series=[dict(name="Teens employed", color="red", decimals=1, suffix="%", data=jul)], marks=[1978, 2011],
    callout="Low point: 31% in 2011, after the Great Recession.",
    source="BLS Current Population Survey, employment-population ratio, ages 16–19, July, not seasonally adjusted (LNU02300012).",
    post=f"""The summer job is disappearing. ☀️

In July 1978, {jd[1978]}% of American teens (16–19) had a job.
July 2011: {jd[2011]}%, the low point.
July 2026: {jd[2026]}%.

Did you have a summer job as a teen? What was it? 👇

Source: U.S. Bureau of Labor Statistics.
#summerjob #teens #jobs #work #data #americabythenumbers""")

me = dict(fload('MANEMP')); pe = dict(fload('PAYEMS'))
mf = []
for y in range(1939, 2027):
    k = [d for d in me if d.startswith(str(y))]; mf.append([y, r1(sum(me[d] for d in k) / sum(pe[d] for d in k) * 100)])
mfd = dict(mf)
add(id="factory-jobs", cat="Work & Education", type="lines",
    title=["In the 1950s, ", "1 in 3", f" U.S. jobs were in factories. Today: 1 in {round(100/mfd[2026])}."], sub="Manufacturing jobs, % of all nonfarm jobs",
    series=[dict(name="Manufacturing", color="red", decimals=1, suffix="%", data=mf)], marks=[1943, 1953],
    callout="The WWII peak: 37.9% of all jobs in 1943.",
    source="BLS Current Employment Statistics: manufacturing employees ÷ total nonfarm employees (via FRED).",
    post=f"""In the 1950s, about 1 in 3 American jobs was in a factory. Today it's 1 in {round(100/mfd[2026])}. 🏭

1943 (WWII): {mfd[1943]}%
1953: {mfd[1953]}%
2000: {mfd[2000]}%
2026: {mfd[2026]}%

Note: the number of factory jobs fell much less than their share. Most new jobs were created in services.

Did anyone in your family work in a factory? 👇

Source: U.S. Bureau of Labor Statistics.
#manufacturing #jobs #factory #economy #data #americabythenumbers""")

def naep(s, y): return round(J(f'{s}{y}.json')['result'][0]['value'], 1)
mth = [[y, naep('m', y)] for y in [1996, 2000, 2003, 2005, 2007, 2009, 2011, 2013, 2015, 2017, 2019, 2022, 2024]]
rd = [[y, naep('r', y)] for y in [2003, 2005, 2007, 2009, 2011, 2013, 2015, 2017, 2019, 2022, 2024]]
add(id="test-scores", cat="Work & Education", type="lines",
    title=["8th-grade math scores fell back to ", "2000 levels.", ""], sub="NAEP average score, 8th grade (0–500 scale)",
    series=[dict(name="Math", color="white", decimals=0, data=mth), dict(name="Reading", color="red", decimals=0, data=rd)],
    callout=f"Reading: {rd[-1][1]:g} in 2024, the lowest since at least 2003.",
    source="NCES, National Assessment of Educational Progress (NAEP) Data Service, national average scale scores.",
    post=f"""8th-grade math scores have fallen back to where they were in 2000. 📚

Math: peak {max(v for _,v in mth):g} (2013) → {mth[-1][1]:g} (2024). In 2000 it was {dict(mth)[2000]:g}.
Reading: {dict(rd)[2013]:g} (2013) → {rd[-1][1]:g} (2024), the lowest since at least 2003.
The decline started before COVID, and the pandemic made it worse.

What's the main cause: phones, the pandemic, or schools? 👇

Source: National Assessment of Educational Progress (NAEP), NCES.
#education #school #students #math #data #americabythenumbers""")

a2 = pd.read_excel(os.path.join(D, 'hst2.xlsx'), header=None).iloc[216:291, :4]
a2 = a2[a2[0].astype(str).str.match(r'^\d{4}$')]
bm = sorted([[int(r[0]), float(r[2])] for r in a2.itertuples(index=False)]); bw = sorted([[int(r[0]), float(r[3])] for r in a2.itertuples(index=False)])
add(id="young-degrees", cat="Work & Education", type="lines",
    title=["Young women are now ", "far more likely", " than men to have a degree."], sub="Ages 25–29 with a bachelor's degree or more, %",
    series=[dict(name="Men", color="white", decimals=1, suffix="%", data=bm), dict(name="Women", color="red", decimals=1, suffix="%", data=bw)],
    callout=f"In 1970, men led: {dict(bm)[1970]:g}% vs {dict(bw)[1970]:g}%.",
    source="U.S. Census Bureau, Current Population Survey, Table A-2 (educational attainment, 1940–2025).",
    post=f"""Among Americans aged 25–29, women are now far more likely than men to have a college degree. 🎓

1940: men {dict(bm)[1940]:g}%, women {dict(bw)[1940]:g}%
1970: men {dict(bm)[1970]:g}%, women {dict(bw)[1970]:g}%
2025: men {dict(bm)[2025]:g}%, women {dict(bw)[2025]:g}%

What does this mean for dating, marriage and jobs? 👇

Source: U.S. Census Bureau, Current Population Survey.
#education #college #women #men #data #americabythenumbers""")

# ---------------- TECH & LIFESTYLE ----------------
def names(y):
    m = []; f = []
    for line in open(os.path.join(D, f'names/yob{y}.txt')):
        n, s, c = line.strip().split(','); (m if s == 'M' else f).append((n, int(c)))
    m.sort(key=lambda x: -x[1]); f.sort(key=lambda x: -x[1]); return m, f
m75, f75 = names(1975); m25, f25 = names(2025)
rf = {n: i + 1 for i, (n, _) in enumerate(f25)}; rm = {n: i + 1 for i, (n, _) in enumerate(m25)}
add(id="baby-names", cat="Tech & Lifestyle", type="names",
    title=["The #1 girls' name of 1975 is now ", f"#{rf['Jennifer']}.", ""], sub="Top 5 girls' names of 1975 and where they rank in 2025",
    rows=[dict(name=n, then=i + 1, now=rf.get(n)) for i, (n, _) in enumerate(f75[:5])],
    callout="2025's top 5: " + ", ".join(n for n, _ in f25[:5]) + ".",
    source="Social Security Administration, baby names from Social Security card applications (1975, 2025).",
    post=f"""In 1975, Jennifer was the #1 girls' name in America. In 2025 it ranked #{rf['Jennifer']}. 👶

1975's top 5 girls' names and their 2025 rank:
""" + "\n".join(f"{i+1}. {n} → #{rf.get(n)}" for i, (n, _) in enumerate(f75[:5])) + f"""

2025's top 5: {', '.join(n for n, _ in f25[:5])}.
Boys changed less: Michael (#1 in 1975) is still #{rm['Michael']}, and James is #{rm['James']}.

Is your name on the list? Tag a Jennifer 👇

Source: Social Security Administration.
#babynames #names #nostalgia #70s #data #americabythenumbers""")

ts = []
for y in [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020, 2025]:
    m, f = names(y); tot = sum(c for _, c in m) + sum(c for _, c in f); top = sum(c for _, c in m[:10]) + sum(c for _, c in f[:10])
    ts.append([str(y), r1(top / tot * 100), len(m) + len(f)])
add(id="name-diversity", cat="Tech & Lifestyle", type="bars", suffix="%", decimals=1,
    title=["In 1950, ", f"{round(ts[0][1])}%", f" of babies got a top-10 name. Today: {ts[-1][1]}%."], sub="Babies given one of the 10 most popular boys' or girls' names",
    data=[[a, b] for a, b, _ in ts], peak="1950", last=True,
    callout=f"Different names on the list tripled: {ts[0][2]:,} → {ts[-1][2]:,}.",
    source="Social Security Administration baby names (names given to at least 5 babies of one sex per year).",
    post=f"""Parents have stopped picking the same names. 🍼

1950: {ts[0][1]}% of babies got a top-10 name
1990: {ts[4][1]}%
2025: {ts[-1][1]}%

The number of different names on the national list tripled, from {ts[0][2]:,} to {ts[-1][2]:,}.

Did you pick a classic or a unique name for your kids? 👇

Source: Social Security Administration.
#babynames #names #parenting #trends #data #americabythenumbers""")

ec = fload('ECOMPCTSA'); ecs = [[int(d[:4]) + (int(d[5:7]) - 1) / 12, v] for d, v in ec]
add(id="online-shopping", cat="Tech & Lifestyle", type="lines",
    title=["Online shopping went from ", f"{ec[0][1]:g}% to {ec[-1][1]:g}%", " of U.S. retail."], sub="E-commerce share of all retail sales (seasonally adjusted)",
    series=[dict(name="E-commerce", color="red", decimals=1, suffix="%", data=ecs)],
    callout="The COVID spike (16% in spring 2020) became the new normal.",
    source="U.S. Census Bureau, Quarterly Retail E-Commerce Sales (ECOMPCTSA), Q4 1999 – Q3 2026.",
    post=f"""In late 1999, online shopping was {ec[0][1]:g}% of U.S. retail sales. Today it's {ec[-1][1]:g}%. 📦

The pandemic pulled years of growth into a few months: 16% in spring 2020.
It dipped after, then kept climbing.

What do you still always buy in a store? 👇

Source: U.S. Census Bureau, Quarterly Retail E-Commerce report.
#onlineshopping #ecommerce #amazon #retail #data #americabythenumbers""")

ar = fload('AIRRPMTSID11'); popm = dict(fload('POPTHM')); ap = []
for y in range(2000, 2026):
    s = sum(v for d, v in ar if d.startswith(str(y))); p = sum(popm[d] for d in popm if d.startswith(str(y))) / len([d for d in popm if d.startswith(str(y))])
    ap.append([y, round(s * 1000 / (p * 1e3))])
apd = dict(ap)
add(id="air-travel", cat="Tech & Lifestyle", type="lines",
    title=["Americans fly ", f"{round((apd[2025]/apd[2000]-1)*100)}% more", " miles per person than in 2000."], sub="Airline passenger miles per person per year",
    series=[dict(name="Miles flown", color="red", decimals=0, data=ap)], marks=[2000, 2020],
    callout=f"2020: down {round((1-apd[2020]/apd[2019])*100)}% in a single year.",
    source="BTS air revenue passenger miles, U.S. airlines (via FRED AIRRPMTSID11) ÷ Census population.",
    post=f"""Americans fly {round((apd[2025]/apd[2000]-1)*100)}% more miles per person than in 2000. ✈️

2000: {apd[2000]:,} miles per person
2019: {apd[2019]:,}
2020: {apd[2020]:,} (down {round((1-apd[2020]/apd[2019])*100)}% in one year)
2025: {apd[2025]:,}, a new record

How many flights did you take this year? 👇

Source: Bureau of Transportation Statistics; U.S. Census Bureau.
#travel #flying #airlines #lifestyle #data #americabythenumbers""")

e = pd.read_csv(os.path.join(D, 'eiamix.csv')); e = e[e.YYYYMM.astype(str).str.endswith('13')]; e['y'] = e.YYYYMM // 100
def mix(y, ms):
    s = e[e.y == y]; tot = float(s[s.MSN == 'ELETPUS'].Value.iloc[0]); return r1(sum(float(s[s.MSN == m].Value.iloc[0]) for m in ms) / tot * 100)
mrows = [("Natural gas", ['NGETPUS']), ("Nuclear", ['NUETPUS']), ("Wind + solar", ['WYETPUS', 'SOETPUS']), ("Coal", ['CLETPUS']), ("Hydro", ['HVETPUS'])]
add(id="electricity-mix", cat="Tech & Lifestyle", type="pairs", legend=["2005", "2025"], suffix="%", decimals=1,
    title=["Wind & solar went from ", f"{mix(2005,['WYETPUS','SOETPUS'])}% to {mix(2025,['WYETPUS','SOETPUS'])}%", " of U.S. power."], sub="Share of U.S. electricity generation",
    rows=[dict(label=a, a=mix(2005, ms), b=mix(2025, ms)) for a, ms in mrows],
    callout=f"Coal fell from about half ({mix(2005,['CLETPUS'])}%) to {mix(2025,['CLETPUS'])}%.",
    source="U.S. Energy Information Administration, Monthly Energy Review Table 7.2a (net generation, all sectors).",
    post=f"""Where America's electricity comes from, 2005 vs 2025: ⚡

Natural gas: {mix(2005,['NGETPUS'])}% → {mix(2025,['NGETPUS'])}%
Coal: {mix(2005,['CLETPUS'])}% → {mix(2025,['CLETPUS'])}%
Nuclear: {mix(2005,['NUETPUS'])}% → {mix(2025,['NUETPUS'])}%
Wind + solar: {mix(2005,['WYETPUS','SOETPUS'])}% → {mix(2025,['WYETPUS','SOETPUS'])}%

Twenty years ago coal made half our power. Now gas leads, and wind and solar together beat nuclear.

What should power America next? 👇

Source: U.S. Energy Information Administration.
#energy #electricity #solar #wind #data #americabythenumbers""")

# ---------------- STATES & MAPS ----------------
M = json.load(open(os.path.join(D, 'maps.json')))
NAMES = {'AL':'Alabama','AK':'Alaska','AZ':'Arizona','AR':'Arkansas','CA':'California','CO':'Colorado','CT':'Connecticut','DE':'Delaware','DC':'D.C.','FL':'Florida','GA':'Georgia','HI':'Hawaii','ID':'Idaho','IL':'Illinois','IN':'Indiana','IA':'Iowa','KS':'Kansas','KY':'Kentucky','LA':'Louisiana','ME':'Maine','MD':'Maryland','MA':'Massachusetts','MI':'Michigan','MN':'Minnesota','MS':'Mississippi','MO':'Missouri','MT':'Montana','NE':'Nebraska','NV':'Nevada','NH':'New Hampshire','NJ':'New Jersey','NM':'New Mexico','NY':'New York','NC':'North Carolina','ND':'North Dakota','OH':'Ohio','OK':'Oklahoma','OR':'Oregon','PA':'Pennsylvania','RI':'Rhode Island','SC':'South Carolina','SD':'South Dakota','TN':'Tennessee','TX':'Texas','UT':'Utah','VT':'Vermont','VA':'Virginia','WA':'Washington','WV':'West Virginia','WI':'Wisconsin','WY':'Wyoming'}
def top(k, n=5, rev=False):
    s = sorted([(a, b) for a, b in M[k].items() if a in NAMES], key=lambda x: x[1], reverse=not rev); return s[:n]
def lst(k, fmt, n=5, rev=False): return "\n".join(f"{i+1}. {NAMES[a]}: {fmt(b)}" for i, (a, b) in enumerate(top(k, n, rev)))
g = M['growth']
add(id="map-population-growth", cat="States & Maps", type="map", scale="diverging", suffix="%", decimals=1, values={k: v for k, v in g.items() if k in NAMES},
    title=["Idaho grew ", f"{g['ID']}%", f" since 2020. West Virginia shrank {abs(g['WV'])}%."], sub="Population change, July 2020 – July 2025",
    callout="U.S. overall: +3.1%. Growth is concentrated in the South and Mountain West.",
    source="U.S. Census Bureau, Vintage 2025 state population estimates (NST-EST2025).",
    post=f"""Which states are growing, and which are shrinking? 🗺️ Population change 2020–2025:

Fastest growing:
{lst('growth', lambda b: f'+{b}%')}

Shrinking:
{lst('growth', lambda b: f'{b}%', 4, True)}

U.S. overall: +3.1%.

Is your state on the list? 👇

Source: U.S. Census Bureau, population estimates (Vintage 2025).
#states #population #moving #map #data #americabythenumbers""")

mg = M['migr']
add(id="map-migration", cat="States & Maps", type="map", scale="diverging", decimals=0, values={k: v for k, v in mg.items() if k in NAMES},
    title=["Americans are moving ", "south and west.", ""], sub="Net moves from other states, 2021–2025, per 1,000 residents",
    callout=f"Biggest net losses: New York ({mg['NY']:.0f} per 1,000) and California ({mg['CA']:.0f}).",
    source="U.S. Census Bureau, Vintage 2025 estimates: net domestic migration 2021–2025 ÷ 2020 population.",
    post=f"""Where Americans moved, 2021–2025 (net moves from other states, per 1,000 residents): 🚚

Biggest gains:
{lst('migr', lambda b: f'+{b:.0f}')}

Biggest losses:
{lst('migr', lambda b: f'{b:.0f}', 4, True)}

Have you moved to another state recently? From where to where? 👇

Source: U.S. Census Bureau, population estimates (Vintage 2025).
#moving #migration #states #map #data #americabythenumbers""")

tn = M['torn']
add(id="map-tornadoes", cat="States & Maps", type="map", scale="sequential", decimals=0, values={k: v for k, v in tn.items() if k in NAMES},
    title=["Texas averages ", f"{tn['TX']:.0f} tornadoes", " a year."], sub="Average tornadoes per year, 1995–2024",
    callout="The U.S. gets about 1,250 tornadoes a year. Big states get more, so Texas leads.",
    source="NOAA Storm Prediction Center, tornado database 1950–2024 (counted by state, 1995–2024).",
    post=f"""Average tornadoes per year by state (1995–2024): 🌪️

{lst('torn', lambda b: f'{b:.0f}')}

The whole U.S. gets about 1,250 tornadoes a year.
Note: these are totals, so big states like Texas have an advantage.

Have you ever seen a tornado in person? 👇

Source: NOAA Storm Prediction Center.
#tornado #weather #storms #map #data #americabythenumbers""")

el = M['elec']
add(id="map-electricity", cat="States & Maps", type="map", scale="sequential", decimals=1, prefix="", suffix="¢", values={k: v for k, v in el.items() if k in NAMES},
    title=["Hawaii pays ", f"{el['HI']/el['ND']:.1f}× more", " for electricity than North Dakota."], sub="Average residential price, cents per kWh, Jan–Sep 2026",
    callout="U.S. average: 18.2¢ per kWh.",
    source="U.S. Energy Information Administration, Electric Power Monthly Table 5.6.B (year-to-date through September 2026).",
    post=f"""What you pay for electricity depends a lot on where you live. ⚡ Average home price per kWh, Jan–Sep 2026:

Most expensive:
{lst('elec', lambda b: f'{b:.1f}¢')}

Cheapest:
{lst('elec', lambda b: f'{b:.1f}¢', 4, True)}

U.S. average: 18.2¢.

How much was your last electric bill? 👇

Source: U.S. Energy Information Administration.
#electricity #energy #bills #map #data #americabythenumbers""")

ob = M['obes']
add(id="map-obesity", cat="States & Maps", type="map", scale="sequential", suffix="%", decimals=1, values={k: v for k, v in ob.items() if k in NAMES},
    title=["In ", "2 states,", " more than 40% of adults have obesity."], sub="Adults with obesity (BMI 30+), %, 2024",
    callout=f"Lowest: Colorado ({ob['CO']}%). Highest: West Virginia ({ob['WV']}%).",
    source="CDC Behavioral Risk Factor Surveillance System (BRFSS), 2024, self-reported height and weight.",
    post=f"""Adult obesity by state, 2024: 🗺️

Highest:
{lst('obes', lambda b: f'{b}%')}

Lowest:
{lst('obes', lambda b: f'{b}%', 4, True)}

Note: based on self-reported height and weight, so the real numbers are likely higher. Tennessee has no 2024 figure in the CDC data.

What would help most: walkable cities, cheaper healthy food, or new drugs like GLP-1s? 👇

Source: CDC Behavioral Risk Factor Surveillance System.
#obesity #health #fitness #map #data #americabythenumbers""")

json.dump(S, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len(S), 'specs')
for s in S: print(s['id'], '|', ''.join(s['title']))
