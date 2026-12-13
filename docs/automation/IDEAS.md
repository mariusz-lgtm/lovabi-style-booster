# Lista tematów

Status: `done` · `next` · `idea`. Przed produkcją sprawdź, czy dla każdego porównania są oficjalne dane.

| Status | Temat | Przykładowe porównania |
|---|---|---|
| done | American Man vs American Woman | wykształcenie, dom, płace, czas pracy, zdrowie, długość życia |
| done | America 1995 vs Today | dochód, dom, czesne, ślub, długość życia, płaca minimalna |
| idea | Your Paycheck: Then vs Now (1970 vs today) | dochód, ceny domów i aut, czesne, oszczędności, godziny pracy |
| idea | Gen Z vs Boomers at 25 | posiadanie domu, dług studencki, zarobki realne, mieszkanie z rodzicami |
| idea | Texas vs California | koszt życia, podatki, dom, zarobki, migracja |
| idea | Rich America vs Poor America (top 10% vs bottom 50%) | udział w majątku, dochód, długość życia, wykształcenie |
| idea | America vs Europe (avg) | urlop, godziny pracy, długość życia, ceny opieki zdrowotnej |
| idea | City vs Countryside | dochód, ceny domów, dojazdy, posiadanie broni, długość życia |
| idea | America 2000 vs Today | podobne do 1995, inne liczby (telefony, internet, benzyna) |
| idea | Married vs Single Americans | dochód, majątek, zdrowie, szczęście (Pew/GSS) |

## Jak szukać ciekawych tematów (własny research, bez agregatorów)

Nie cytujemy Our World in Data, Statisty, Visual Capitalist ani cudzych wykresów. Bierzemy surowe dane z instytucji USA i sami znajdujemy historię.

**Kopalnie danych:**
- **Census ACS:** dochody, czynsze, dojazdy, gospodarstwa domowe. Dane na poziomie stanów i hrabstw, dobre do map i rankingów.
- **BLS:**
  - CPI: ceny konkretnych produktów od lat 80, np. jajka, benzyna, czynsz.
  - ATUS: na co Amerykanie zużywają czas.
  - Consumer Expenditure Survey: na co wydają.
  - OEWS: zarobki w ~800 zawodach.
- **FRED:** szeregi czasowe makro, gotowe do „then vs now”.
- **Fed SCF:** majątek według wieku i grup.
- **IRS SOI:** dochody według stanów i migracja podatników między stanami.
- **CDC WONDER / NCHS:** zgony, przyczyny, długość życia, urodzenia.
- **USDA ERS:** jedzenie, ceny żywności, ile z budżetu idzie na jedzenie.
- **EIA:** energia, prąd, benzyna według stanów.
- **BTS:** loty, dojazdy, koszty posiadania auta.
- **NCES:** szkoły, czesne, dług studencki.
- **HUD:** czynsze rynkowe (Fair Market Rents) w każdym hrabstwie.

**Wzorce, które dają „wow”:**
1. **Godziny pracy zamiast dolarów:** ile godzin pracy za płacę medianową kosztuje dom, auto albo bilet do kina, kiedyś i dziś.
2. **Then vs now z produktem:** cena tej samej rzeczy w 1980, 2000 i dziś, nominalnie i po inflacji.
3. **Ranking stanów** i zaskakujący lider albo zaskakujący ostatni.
4. **Kontrast dwóch grup:** pokolenia, płeć, miasto vs wieś, stan vs stan.
5. **Odwrócenie intuicji:** coś, co „wszyscy wiedzą”, a dane mówią inaczej.
6. **Przeliczenie na osobę albo na dzień:** duże liczby stają się zrozumiałe.

Każdy pomysł przed produkcją: pobierz dane ze źródła, policz sam, zapisz tabelę, rok i link.

---

## Poszerzony zakres (poza finansami)

Legenda dostępności danych: **F** = jest w FRED (działa teraz) · **K** = wymaga darmowego klucza API · **H** = trzeba dopuścić host w ustawieniach sieci środowiska.

### Zdrowie i życie
| Temat | Źródło | Dost. | Forma |
|---|---|---|---|
| Na co umierają Amerykanie w każdym wieku (20, 40, 60, 80) | CDC WONDER / NCHS | H | ranking / Short |
| Przedawkowania vs wypadki drogowe vs zabójstwa, 2000→dziś | CDC NCHS | H | linie |
| Otyłość według stanów | CDC BRFSS | H | mapa |
| Ile śpimy, ile siedzimy przed ekranem | BLS ATUS | H | „doba Amerykanina” |
| Wiek matki przy pierwszym dziecku, liczba urodzeń | CDC NVSS | H | linie / then vs now |

### Rodzina i społeczeństwo
| Temat | Źródło | Dost. | Forma |
|---|---|---|---|
| Młodzi (25–34) mieszkający z rodzicami | Census CPS | H | then vs now |
| Osoby żyjące samotnie, małżeństwa i rozwody | Census, CDC | H | linie |
| Czas z przyjaciółmi vs czas sam | BLS ATUS | H | linie, wzrost samotności |
| Imiona: najpopularniejsze kiedyś i dziś | Social Security Admin. | H | ranking, viral |
| Religijność, zaufanie do instytucji | Gallup, GSS (NORC) | H | linie |

### Praca i edukacja
| Temat | Źródło | Dost. | Forma |
|---|---|---|---|
| Zawody najlepiej i najgorzej płatne bez studiów | BLS OEWS | H | ranking |
| Mężczyźni vs kobiety na studiach (60/40) | NCES | H | linie |
| Wyniki uczniów (NAEP), czytanie i matematyka | NCES NAEP | H | linie |
| Praca zdalna po pandemii | BLS ATUS, Census | H | then vs now |
| Zawody, które zniknęły, i nowe | Census, BLS | H | before/after |

### Bezpieczeństwo i prawo
| Temat | Źródło | Dost. | Forma |
|---|---|---|---|
| Przestępczość 1990 vs dziś (spadek, wbrew odczuciu) | FBI UCR, BJS NCVS | H | odwrócenie intuicji |
| Śmiertelność na drogach, najgroźniejsze stany | NHTSA FARS | H | mapa |
| Liczba osadzonych na 100 tys. | BJS | H | linie |
| Najczęstsze przyczyny wypadków (alkohol, prędkość, telefon) | NHTSA | H | ranking |

### Codzienność i konsumpcja
| Temat | Źródło | Dost. | Forma |
|---|---|---|---|
| Co jemy: mięso, cukier, mleko na osobę od 1970 | USDA ERS | H | then vs now |
| Wydatki: na jedzenie poza domem vs w domu | USDA ERS, BLS CE | H/F | linie |
| Auta: średni wiek auta, mile rocznie, ceny | BTS, FHWA, BLS | H/F | then vs now |
| Prąd i energia: zużycie domu, ceny według stanów | EIA | H/K | mapa |
| Na co idzie typowy budżet domowy | BLS Consumer Expenditure | H | wykres kołowy / słupki |

### Geografia i stany (mapy = najwięcej udostępnień)
| Temat | Źródło | Dost. | Forma |
|---|---|---|---|
| Skąd i dokąd przeprowadzają się Amerykanie | IRS SOI, Census | H | mapa przepływów |
| Najstarsze i najmłodsze stany (mediana wieku) | Census ACS | K | mapa |
| Czas dojazdu do pracy według stanów | Census ACS | K | mapa |
| Odsetek urodzonych za granicą według stanów | Census ACS | K | mapa |
| Pogoda: najcieplejsze lata, najwięcej tornad | NOAA | H | linie / mapa |

### Technologia i styl życia
| Temat | Źródło | Dost. | Forma |
|---|---|---|---|
| Internet, smartfony, social media: kto i ile | Pew Research (surowe badania), Census | H | adopcja w czasie |
| Loty: liczba pasażerów, opóźnienia, najgorsze lotniska | BTS | H | ranking |
| Parki narodowe: odwiedziny | National Park Service | H | ranking, sezonowo |

### Formaty specjalne
- **„Guess the number” Short:** pytanie, 3 s na zgadnięcie, potem odpowiedź. Dużo komentarzy.
- **Seria „Your State”:** 1 grafika na stan, dobrze się udostępnia lokalnie.
- **Kalendarzowe:** Thanksgiving (ceny indyka, z BLS), Super Bowl, 4 lipca, Halloween, podatki w kwietniu.
- **„Then vs now” rok po roku:** 1975 / 1985 / 1995 / 2005 vs dziś jako seria Shortów.
- **Mit vs fakt:** odwrócenie intuicji (przestępczość, zakupy, mieszkania w 1984).
