# America by the Numbers: pakiet do automatyzacji

Ten folder opisuje wszystko, co robimy ręcznie przy produkcji jednego Shorta. Ma wystarczyć, żeby inny agent albo narzędzie (np. Openbot) przejął produkcję.

| Plik | Co zawiera |
|---|---|
| `README.md` | ten plik: projekt, stan obecny, architektura automatyzacji |
| `PIPELINE.md` | krok po kroku: komendy, API, parametry, kontrola jakości |
| `AGENT_BRIEF.md` | gotowy brief / system prompt dla agenta (po angielsku) |
| `EPISODE_TEMPLATE.md` | szablon nowego odcinka i wypełniony przykład (1995 vs Today) |
| `IDEAS.md` | lista tematów do kolejnych odcinków |

---

## 1. Co robimy

- **Kanał:** *America by the Numbers* (@americabythenumbers). Pionowe filmy 60–75 s, które porównują dane o USA, np. „mężczyźni vs kobiety” albo „1995 vs dziś”.
- **Platformy:** najpierw YouTube Shorts, potem ten sam plik na Facebook Reels i TikTok.
- **Widz:** dorośli Amerykanie, wersja wyłącznie angielska.
- **Format:** ciemne tło, duże liczby, proste animowane wykresy, napisy słowo po słowie zsynchronizowane z lektorem, a na końcu pytanie do widza (CTA w komentarzach).
- **Pierwowzór:** polski TikTok „Polak kontra Polka” z @polska.w.liczbach3. Analiza formatu jest w `docs/content/he-vs-she-us-format.md`.
- **Branding:** `docs/content/channel-branding.md` (kolory, opisy, szablon opisu filmu). **Zasada: nigdy nie obiecujemy regularności („every week”, „daily” itp.).**

## 2. Gotowe odcinki

| # | Tytuł | Kod | Plik |
|---|---|---|---|
| 1 | American Man vs American Woman | `video/src/ManVsWoman.tsx` | `out/man-vs-woman-v4.mp4` |
| 2 | America 1995 vs Today | `video/src/v1995/Video1995.tsx` | `out/america-1995-v1.mp4` |

Katalog `video/out/` nie jest w gicie, więc pliki MP4 trzeba przechowywać osobno.

## 3. Stos technologiczny

| Element | Narzędzie | Uwagi |
|---|---|---|
| Animacja i render | **Remotion 4.0.549** (React 19, TypeScript) | `video/`, 1080×1920, 30 fps, H.264 |
| Lektor | **ElevenLabs TTS**, głos *Logan – Cinematic Documentary Narrator* (`fXpOD56ByhVaodJgM2Ls`) | potem przyspieszenie ×1.07 w ffmpeg |
| Czasy słów | **ElevenLabs Scribe** (speech-to-text, znaczniki słów) | napędzają wszystkie animacje |
| Muzyka i SFX | ElevenLabs Music i Sound Effects, wygenerowane raz | `video/public/audio/`, używane ponownie |
| Audio master | **ffmpeg** loudnorm do −14 LUFS | standard YouTube |
| Dane | oficjalne źródła USA (Census, BLS, CDC, FRED, College Board itd.) | każda liczba ma źródło w filmie i w opisie |
| Repo | GitHub `mariusz-lgtm/lovabi-style-booster` | |

Remotion jest darmowy dla osób prywatnych i firm do 3 pracowników. Większa firma potrzebuje licencji firmowej.

## 4. Proces jednego odcinka (skrót, szczegóły w `PIPELINE.md`)

1. **Temat:** wybór z `IDEAS.md`.
2. **Research:** 5–7 porównań, każde z oficjalnym źródłem i rokiem.
3. **Skrypt:** ok. 170–190 słów, liczby zapisane słownie, struktura hook → pytanie → 6 scen → CTA.
4. **Lektor:** ElevenLabs TTS, potem atempo 1.07.
5. **Czasy słów:** Scribe, przeskalowanie ÷1.07, zapis do `words.json`.
6. **Animacja:** plik `.tsx` z mapą scen przypiętą do słów.
7. **Kontrola:** render kilkunastu klatek i przegląd (nakładanie się, ucięte teksty, poprawność liczb).
8. **Render i master:** MP4, loudnorm −14 LUFS.
9. **Metadane:** tytuł, opis ze źródłami, przypięty komentarz, tagi.
10. **Publikacja:** YouTube, potem FB i TikTok.

Ręczny czas pracy agenta to ok. 30–60 min na odcinek. Koszt ElevenLabs to ok. 600 kredytów (sam lektor). Transkrypcja w ElevenLabs Creative była darmowa, przez API może kosztować.

## 5. Proponowana architektura automatyzacji

```
[harmonogram / trigger]
        │
        ▼
 ┌──────────────┐   ┌───────────┐   ┌──────────────┐   ┌───────────┐   ┌─────────────┐
 │ 1. research  │──▶│ 2. skrypt │──▶│ 3. audio     │──▶│ 4. render │──▶│ 5. QA + meta│
 │ dane+źródła  │   │ + spec    │   │ TTS, Scribe  │   │ Remotion  │   │ klatki, opis│
 └──────────────┘   └───────────┘   └──────────────┘   └───────────┘   └─────┬───────┘
                                                                             │
                                                         ┌───────────────────▼────────┐
                                                         │ 6. AKCEPTACJA CZŁOWIEKA    │
                                                         │ (MP4 + spec + źródła)      │
                                                         └───────────────────┬────────┘
                                                                             ▼
                                                                 7. upload YT → FB → TikTok
```

### Rekomendacje

1. **Najpierw szablon, potem agent.** Dziś każdy odcinek to nowy plik `.tsx` (ok. 400 linii). Do automatyzacji trzeba zbudować jedną uniwersalną kompozycję, która czyta `episodes/<slug>/spec.json` (schemat w `EPISODE_TEMPLATE.md`). Agent wypełnia wtedy tylko JSON, a ryzyko błędu i rozjazdu stylu spada wielokrotnie.
2. **Człowiek akceptuje przed publikacją, przynajmniej na początku.** Kanał żyje z wiarygodności liczb. Agent bywa odcięty od stron źródłowych: census.gov, eia.gov i pewresearch.org były zablokowane w naszym środowisku. Wtedy opiera się na wyszukiwarce i może pomylić rok albo definicję.
3. **Twarde reguły w QA:**
   - każda liczba z ekranu musi wystąpić w skrypcie i mieć źródło,
   - wartości „today” i „then” muszą mieć zgodne jednostki (nominalne vs po inflacji),
   - zakaz słów „every week”, „daily”, „subscribe for more every…”.
4. **Upload na później.** YouTube Data API wymaga OAuth kanału, a TikTok i Facebook mają własne API. Najprościej zostawić upload ręcznie, dopóki 5–10 odcinków nie przejdzie bez poprawek.

### Co musi mieć narzędzie, które to uruchomi (Openbot lub inne)

- Shell z Node 18+, ffmpeg i Chromium. Remotion potrzebuje przeglądarki: `Config.setBrowserExecutable` w `video/remotion.config.ts` wskazuje lokalny Chromium. Na innej maszynie zmień ścieżkę albo usuń tę linię, a Remotion pobierze swoją.
- Klucz **ElevenLabs API** (nagłówek `xi-api-key`).
- Dostęp do wyszukiwarki i pobierania stron z danymi.
- Dostęp do repo (clone/commit/push).
- Model, który umie oglądać obrazy. Kontrola klatek jest wizualna.
- Miejsce na pliki MP4 (np. Google Drive, S3 albo artefakt CI).
