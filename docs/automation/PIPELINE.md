# Pipeline: krok po kroku

Ścieżki są względem katalogu `video/`. `<slug>` to krótka nazwa odcinka, np. `v1995`.

## 0. Przygotowanie (jednorazowo)

```bash
cd video
npm ci
```

`remotion.config.ts` ustawia lokalny Chromium (`/opt/pw-browsers/...`). Na innej maszynie zmień ścieżkę albo usuń `setBrowserExecutable`, a Remotion pobierze przeglądarkę sam.

Podgląd interaktywny: `npx remotion studio`.

---

## 1. Research danych

Dla każdego porównania zapisz:

- wartość „A” i wartość „B” (np. 1995 i dziś) z jednostką,
- **dokładny rok lub okres** obu wartości,
- instytucję i nazwę tabeli lub raportu, a jeśli się da, URL,
- informację, czy kwoty są nominalne, czy po inflacji. Jeśli przeliczasz, użyj BLS CPI-U i podaj oba indeksy (np. 152.4 → 313.689).

Preferowane źródła: U.S. Census Bureau, BLS, BEA, CDC/NCHS, FRED (St. Louis Fed), Department of Labor, College Board, NCES, EIA, Federal Reserve, Pew Research. Wikipedia nie jest źródłem, może tylko wskazać źródło.

Jeśli dla danego roku nie ma danych, użyj najbliższego i opisz to na ekranie. Przykład: wiek przy ślubie jest z 1994, więc etykieta to „MID-'90s”.

## 2. Skrypt lektora

- 170–190 słów, co daje ok. 70 s po przyspieszeniu.
- **Liczby słownie** (`thirty-four thousand dollars`, `seventy-five point eight`). Animacje szukają słów, a TTS lepiej je czyta.
- Słowa, które otwierają sceny, muszą być łatwe do znalezienia, np. pierwsze wystąpienie „College?” albo „But”.
- Struktura (patrz `AGENT_BRIEF.md`): tytuł → hook z paradoksem → pytanie do widza („you decide at the end”) → 5–7 scen danych → zwrot akcji → CTA „Tell me in the comments”.
- Bez obietnic regularności.

## 3. Lektor (ElevenLabs TTS)

Parametry, których użyliśmy:

- głos: **Logan – Cinematic Documentary Narrator**, `voice_id = fXpOD56ByhVaodJgM2Ls`,
- model: `eleven_v4` w ElevenLabs Creative. Przez REST użyj najnowszego dostępnego modelu TTS dla tego głosu (np. `eleven_v3` albo `eleven_multilingual_v2`) i porównaj brzmienie,
- jedna generacja, bez wariantów.

REST (przykład):

```bash
curl -s -X POST "https://api.elevenlabs.io/v1/text-to-speech/fXpOD56ByhVaodJgM2Ls?output_format=mp3_44100_192" \
  -H "xi-api-key: $ELEVENLABS_API_KEY" -H "Content-Type: application/json" \
  -d @- -o public/<slug>/vo_raw.mp3 <<JSON
{"text": "$(cat script.txt)", "model_id": "eleven_multilingual_v2"}
JSON
```

Przyspieszenie (nadaje tempo jak w oryginale):

```bash
ffmpeg -y -i public/<slug>/vo_raw.mp3 -filter:a atempo=1.07 -c:a libmp3lame -b:a 192k public/<slug>/vo.mp3
```

## 4. Czasy słów (`src/<slug>/words.json`)

Format, którego oczekuje kod:

```json
[{"t": "America", "s": 0.0, "e": 0.417}, {"t": "in", "s": 0.449, "e": 0.598}]
```

`t` to słowo z interpunkcją, `s` i `e` to sekundy **w przyspieszonym** pliku.

Opcja A, której używaliśmy: transkrypcja ElevenLabs Scribe pliku **vo_raw.mp3**, potem podzielenie czasów przez 1.07.

```bash
curl -s -X POST https://api.elevenlabs.io/v1/speech-to-text \
  -H "xi-api-key: $ELEVENLABS_API_KEY" \
  -F model_id=scribe_v1 -F timestamps_granularity=word -F file=@public/<slug>/vo_raw.mp3 > /tmp/scribe.json

node -e '
const r=require("/tmp/scribe.json");
const out=r.words.filter(w=>w.type==="word").map(w=>({t:w.text,s:+(w.start/1.07).toFixed(3),e:+(w.end/1.07).toFixed(3)}));
require("fs").writeFileSync("src/<slug>/words.json", JSON.stringify(out));
console.log(out.length,"words, last end",out.at(-1).e);'
```

Opcja B: endpoint TTS `/with-timestamps` zwraca czasy **znaków**. Skleja się je w słowa po spacjach i też dzieli przez 1.07. Wychodzi taniej, bo bez osobnej transkrypcji.

Kontrola: sprawdź, czy liczby zostały zapisane tak samo jak w skrypcie. Scribe potrafi zwrócić „1995” zamiast „nineteen ninety-five”. Słowa wyszukiwane w kodzie muszą pasować do tego, co jest w `words.json`.

## 5. Animacja

**Stan obecny:** każdy odcinek to osobny komponent. Najprościej skopiować `src/v1995/Video1995.tsx` do `src/<slug>/Video<Slug>.tsx` i podmienić sceny.

Kluczowe konwencje:

- `const W = makeW(WORDS)`. `W("college")` zwraca czas startu pierwszego słowa „college”. `W("the", W("twenty-nine"))` zwraca pierwsze „the” **po** „twenty-nine”. Słowa porównywane są po małych literach, bez interpunkcji.
- Mapa scen `T = { title, hook, question, <scena1>, ..., cta, end }`. Każda scena trwa od swojego słowa do startu następnej.
- `SFX`: `whoosh` na wejściu sceny (−0.15 s), `click` na przyciskach i pytajnikach, `impact` przy żółtym tagu z wnioskiem, `ticker` przy licznikach.
- Komponenty z `src/ui.tsx`: `Counter` (licznik), `prog` (płynne 0→1), `pop` (wyskok ze sprężyną), `Tag` (żółta przerywana ramka z wnioskiem), `Label`, `UsFlag`, `ManIcon`, `WomanIcon`.
- Stałe pozycje na ekranie 1080×1920:
  - brand „AMERICA BY THE NUMBERS” na y≈150 po prawej,
  - nagłówek rozdziału (numer, tytuł, podtytuł) na y=280,
  - treść w strefie y≈480–1180,
  - źródło na y=1250,
  - napisy na y=1345, aktywne słowo czerwone.
  - Dolne ok. 450 px zostaw puste, bo zasłania je UI YouTube i TikToka.
- Kolory: tło `#0A0F1D`, „stare” / mężczyzna `#FFFFFF`, „nowe” / kobieta `#E63956`, akcent `#FFD166`, przygaszony `#7D8597`.
- Rejestracja w `src/Root.tsx`: `<Composition id="..." component={...} durationInFrames={Math.round(DURATION_S*FPS)} fps={30} width={1080} height={1920} />`.
- `DURATION_S` to koniec ostatniego słowa + 2.2 s. Na końcu jest przejście do karty tytułowej, żeby film zapętlał się płynnie.

**Docelowo:** jedna kompozycja `Episode`, która czyta `spec.json` (schemat w `EPISODE_TEMPLATE.md`) i ma bibliotekę typów scen: `bars`, `stack`, `icons`, `timeline`, `hbars`, `compare-badges`, `question`, `cta`.

## 6. Kontrola klatek (QA)

```bash
mkdir -p out/<slug>
for s in 2 6 10 15 20 25 30 35 40 45 50 55 60 65 70; do
  npx remotion still src/index.ts <CompositionId> out/<slug>/s_$s.png --frame=$((s*30)) --log=error
done
```

Sklej klatki w arkusz kontaktowy (np. `ffmpeg ... hstack`) i obejrzyj. Sprawdź:

- [ ] tekst nie nachodzi na inne elementy (najczęściej najwyższy słupek wchodzi w podtytuł),
- [ ] nic nie wychodzi poza ekran, szczególnie długie podpisy źródeł,
- [ ] każda scena pojawia się, zanim lektor powie liczbę,
- [ ] liczby na ekranie = liczby w skrypcie = liczby w źródle,
- [ ] klatkę oglądaj **po** zakończeniu animacji (koniec sceny), nie w trakcie licznika.

## 7. Render i mastering

```bash
npx remotion render src/index.ts <CompositionId> out/raw-<slug>.mp4 --codec=h264 --crf=18 --log=error
ffmpeg -y -i out/raw-<slug>.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k -ar 48000 out/<slug>-v1.mp4
ffmpeg -i out/<slug>-v1.mp4 -af ebur128 -f null - 2>&1 | grep -A1 Integrated   # cel ≈ -14 LUFS
```

Głośności: muzyka `MUSIC_VOL = 0.07`, SFX w `VOLUME` w `src/SoundLayer.tsx`. Muzyka ma być ledwo słyszalna pod lektorem.

## 8. Metadane

Wzór w `docs/content/channel-branding.md` (sekcja szablonu Shorta) i przykład w `EPISODE_TEMPLATE.md`:

- **Tytuł:** do ok. 60 znaków, z emoji flagi i pytaniem albo kontrastem.
- **Opis:** pierwsza linia z pytaniem, potem lista liczb z emoji, CTA, sekcja „📊 Sources” z instytucją, tabelą i latami, na końcu hashtagi (`#Shorts` pierwszy).
- **Przypięty komentarz:** pytanie, które zachęca do sporu („Which number surprised you most…?”).
- **Tagi:** 8–12 fraz.

## 9. Publikacja

- **YouTube:** Shorts, kategoria *Education*, *Not made for kids*, język English, lokalizacja USA. Ustaw przypięty komentarz.
- **Facebook Reels i TikTok:** ten sam plik. Na TikToku skróć opis do 2–3 linii plus hashtagi i daj źródła w komentarzu.
- Automatyczny upload: YouTube Data API v3 (`videos.insert`, OAuth konta kanału), TikTok Content Posting API, Meta Graph API (Reels). Każde wymaga zatwierdzenia aplikacji i tokenów, dlatego na razie zostawiamy upload ręczny.

## 10. Commit

```bash
git add video/src/<slug> video/public/<slug>/vo.mp3 video/src/Root.tsx
git commit -m "Add <title> short"
git push
```

`vo_raw.mp3` i `out/` nie trafiają do repo.
