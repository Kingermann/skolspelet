# Skolspelet – anteckningar för Claude

Ett webbspel för barn (åk 1–6) där man övar skolämnen: välj kategori → gör val (årskurs, nivå …) →
spela en runda → stjärnor, konfetti, applåder och ett fotbollskort/klistermärke till albumet.
README.md är skriven för familjen som använder spelet (hur man startar, var man ändrar saker).
Den här filen är för den som utvecklar vidare.

## Kommandon

```bash
npm run dev       # dev-server, bara localhost:5173
npm run dev:lan   # dev-server på hemnätverket (för att testa på telefon)
npm test          # Vitest – måste gå igenom, annars publiceras inget
npm run lint      # oxlint
npm run build     # tsc -b + vite build → dist/ (base /skolspelet/, med CSP)
```

Publicering: varje push till `main` kör `.github/workflows/deploy.yml` (test → build → GitHub Pages).
Repo: github.com/Kingermann/skolspelet.

## Teknik

React 19, TypeScript 7, Vite 8, Vitest 5, oxlint. Inga routrar eller state-bibliotek – `App.tsx`
håller allt state i `useState` och väljer skärm med en `Screen`-union
(`start | setup | play | result | album | settings | profiles | profile-new | profile-edit`).

## Profiler och sparande

- `src/game/profiles.ts` – allt sparande. En enda nyckel i localStorage (`skolspelet`) med
  `{ version: 1, profiles: Profile[] }`. En profil har namn, emoji-bild, album, `roundLength`,
  `soundOn` och `best` (bästa stjärnor per `resultKey(kategori, val)`, t.ex. `matte:grade=3,level=medel,op=+`).
- `App.tsx` håller `data` i state och sparar med en effekt vid varje ändring. Utan vald profil visas
  bara profilskärmarna (`components/ProfileScreens.tsx`).
- `parseSavedData` lagar enskilda trasiga fält; går datan inte att läsa alls flyttas den till
  `skolspelet-trasig` i stället för att skrivas över. Fungerar inte localStorage spelas allt som
  vanligt utan sparande.
- **Ändras formatet:** höj `version` och översätt från den gamla i `parseSavedData` – annars
  försvinner barnens album.
- `LevelScreen` får kategorins tidigare val (`choices`) och bygger själv `{ ...choices, level }`,
  så nyckeln för bästa resultat är alltid exakt samma som rundans inställningar.
- Nya kategorier måste ha inställningar = tidigare val + `level`, med enkla värden (strängar/tal).
  Undantag: läxglosor (`{ homework: true, direction }`) har ingen nivå och skickar
  `saveBest: false` i `onFinish`.
- `Play` får skicka en `RoundSummary` som tredje argument till `onFinish`: `practiceMore`
  (visas som "Öva mer på" på resultatskärmen) och `saveBest`. `useRoundFlow` skickar med
  `marks` och `items` så att rundan kan räkna ut det.
- Profilens `homework` kom till efter version 1 och läses som tom lista om den saknas – nya
  fält som har ett vettigt standardvärde behöver alltså ingen ny version.

## Arkitektur

- `src/categories/<id>/` – en mapp per kategori. `index.ts` exporterar
  `defineCategory<Settings>({ id, name, icon, color, Setup, Play })` (typen i `categories/types.ts`).
  - `Setup` anropar `onStart(settings)` när alla val är gjorda.
  - `Play` anropar `onFinish(firstTryCorrect, total)` när rundan är slut.
  - Registreras i `src/categories/index.ts` (ordningen där = ordningen på startskärmen).
- `src/game/useRoundFlow.ts` – gemensam rundlogik som alla `Play` använder: två försök per fråga,
  svaret visas efter två fel, stjärnmarkering, "rätt i rad" (stort firande var tredje), automatiskt
  vidare efter rätt svar. Kategorin anropar `correct()` / `wrong(retryMsg, revealMsg)` / `advance()`.
  `autoAdvance: false` = man trycker själv på Nästa även efter rätt svar (Historia, där det finns något att läsa).
- `src/game/keyboard.ts` – tangentbordet på datorn, gemensamt för alla rundor: `useKeyDown`, `nextKey` (Enter =
  Nästa) och `choiceKey` (1–4 väljer svar). `components/RoundHeader.tsx` – ✕ med fråga + chips. Nya rundor
  använder de här i stället för egna kopior.
- `src/game/` – övrigt gemensamt: `constants.ts` (rundlängd, stjärngränser, `CARD_SHARE`/`cardTarget`: 70 % rätt på första försöket krävs för kort – `App.finish` delar bara ut belöningar då, `Progress` visar "🃏 5/7"), `gameSettings.ts`
  (context för antal frågor), `grades.ts` / `levels.ts` (årskurs- och nivåval), `sound.ts`
  (Web Audio), `speech.ts` (talsyntes, används av Engelska och av `components/ReadAloud.tsx`, som bara visas när det finns en lokal svensk röst), `celebrate.ts` (konfetti),
  `stickers.ts` (klistermärken i album – `ALBUMS` med sektioner; album N låses upp när N−1 är fullt eller när man redan har något i det, räknat ur profilens `album` utan nytt sparfält; `pickSticker` ger varje sektion med något kvar lika chans och `null` när allt är samlat. `roundRewards` = rundans klistermärke + startpaket (3 kort, helst ett per kortsektion) när ett album blir fullt eller när ett nytt album har tillkommit för den som redan var klar; `App.finish` sparar alla id:n och `Result` öppnar `UnlockCelebration` (helskärm: pokal → paket → kort → till albumet). Dev-läget har knappar i albumet för att fylla/tömma (`import.meta.env.DEV`, följer inte med i bygget). Fotbollsspelare: land på tröjan, `facts` för baksidan som visas när man trycker på kortet i albumet – `CardViewer` i `StickerView.tsx`; siffrorna är kollade nov 2026 och blir gamla), `bonus.ts` (hemliga bonuskort utanför albumen: `pickSticker` ger ett med chansen `BONUS_CHANCE`, och alltid när albumen är fulla; påverkar inte pokaler/upplåsning; fliken "🎁 Bonus" syns först efter första kortet; dräkterna i `components/Outfits.tsx`; bara förnamn + initial, inget som pekar ut barnet), `characters.ts` (album 2: seriefigurer, en sektion per värld; ingen bild på figurerna (upphovsrätt) – egna SVG-teckningar av något figuren är känd för i `components/art/` (registret `art/index.ts`, test kräver en bild per figur; aldrig figuren själv eller dess logga), annars symbol-emoji, eller barnens egen teckning via `image`), `animals.ts` (djurkort från album 2: bild i `public/animals/` = Noto Emoji 3D, nedskalad till 384 px, bakgrund efter `habitat`, fakta på baksidan), `things.ts` (album 3, `kind: 'thing'`: sex sorter i `THING_GROUPS`, data per sort i `things/<sort>.ts`, egna SVG-teckningar i `components/art/things/` – registret `index.ts`, testet kräver en bild per kort; delade delar (hjul, burk, glas) i `parts.tsx`; märken bara som vanlig text, aldrig logotyper eller foton; superbilar får guldram, skimmer och `sounds.engine`), `random.ts`.
- `src/components/` – gemensamma skärmar: `Menus.tsx` (start + album), `GradeScreen`, `LevelScreen`,
  `Result`, `SettingsScreen`, `Progress`, `Header`, `StickerView`.
- `src/index.css` – all styling, färgvariabler överst.
- `public/` – ikon (`icon.svg` = källan: Noto Emojis 🎒, Apache 2.0, på `#c9b8ff`; PNG 180/192/512
  renderade från den, t.ex. med `@resvg/resvg-js` – inget beroende i projektet) och
  `manifest.webmanifest` (relativa sökvägar, eftersom sidan ligger under `/skolspelet/`).
  Familjen spelar som hemskärmsapp på iPhone/iPad – där har appen egen lagring, skild från Safari,
  och en ny ikon syns först när genvägen läggs till igen.

## Kategorier

| Kategori | Kärnfiler | Notering |
|---|---|---|
| Matte | `generator.ts`, `config.ts`, `stories.ts` | Talområden per årskurs × nivå. ~30 % textuppgifter. Max 1000, bara heltal ≥ 0. |
| Matte – moment | `topics/` | Bråk, ekvationer, klockan, mönster, procent (`TOPICS_FOR_GRADE`; procent åk 4–6, "% av" ligger bara under Procent, inte Bråk). Uppgifter kan ha `story` + `answerSuffix` ("kr", "%") – just nu bara procent. `MatteRound` skickar dem till `TopicRound`; `op` i inställningarna är räknesätt eller moment. Svar kan vara heltal, decimaltal, bråk, klocktid eller val (`topics/task.ts`). Bilder ritas som SVG i `Pictures.tsx`; `{3/4}` i text blir ett riktigt bråk. Inga textuppgifter än. |
| Svenska | `words.ts`, `misspell.ts`, `realWords.ts` | Felstavningar skapas med regler. Felstavningar som råkar bli riktiga ord spärras i `realWords.ts`. |
| Engelska | `words.ts`, `quiz.ts`, `homework.ts` | Två lägen (`EngelskaPlay` väljer runda): spelets glosor (årskurs, riktning, nivå, fyra alternativ, förväxlingsord på Svår) och läxglosor (`HomeworkSetup`/`HomeworkRound`: egna glosor i profilen, man skriver svaret, inga nivåer, inget bästa resultat sparas). `SwedishLetters` = å ä ö-knappar under svenska rutor (engelskt tangentbord saknar dem); knapparna tar inte fokus från rutan. |
| Geografi | `countries.ts`, `map.ts`, `WorldMap.tsx`, `flags.ts` | Kartspel (d3-geo/zoom + world-atlas) och flaggquiz (flag-icons). Nivå 1–3 per land. |
| Historia | `content/gradeN.ts`, `round.ts`, `QuizRound.tsx`, `TimelineRound.tsx` | Två lägen (`settings.ts`): quiz och tidslinje. En innehållsfil och en teckningsfil per årskurs (48 frågor, 16–18 saker, 3–6 bilder), registrerade i `content/index.ts` och `art/index.ts`. Åk 1–2 har kortare textgränser (testas). Kolla att en ny fråga inte upprepar en annan årskurs. `minGap` = minsta antal år mellan saker i samma uppgift. `pic` är en emoji eller ett id i `art/index.ts`. Ord som saknas i ordlistan läggs i `gradeN.words.ts` efter kontroll. Fakta ska kollas mot källor; osäkra årtal skrivs "omkring". |

## Konventioner

- **Allt på svenska**: UI-texter, kommentarer, testnamn och commit-meddelanden. Kod-identifierare på engelska.
- Commit-meddelanden: kort rubrik på svenska ("Ny kategori Svenska: rättstavning"), sedan en brödtext
  som förklarar vad och varför. Ett commit per funktion.
- Nämn aldrig "Claude" i commit- eller PR-meddelanden (organisationsregel), inte heller co-author-rader.
- Kommentera med JSDoc på svenska som förklarar *varför* och vad som går att ändra.
- När något ändras som familjen kan vilja justera: uppdatera tabellen "Var ändrar man saker?" i README.
- Nya kategorier ska ha tester, och testerna ska vara datadrivna och täcka hela innehållet:
  - ord kontrolleras mot riktiga ordlistor via `nspell` (`src/testing/dictionaries.ts`,
    dictionary-sv / dictionary-en-gb – bara devDependencies, följer inte med i appen)
  - ingen fråga får kunna ha två rätta svar (t.ex. varje glosa bara en gång)
  - genererade uppgifter testas i tusental (facit, talgränser)

## Säkerhet och integritet (medvetna val – behåll dem)

- Inga externa anrop: inga konton, ingen analys, typsnittet (Fredoka) ligger lokalt via `@fontsource`.
- CSP läggs in i byggd version av ett plugin i `vite.config.ts` – allt från `'self'`. Nya beroenden
  får inte kräva externa domäner, inline-skript eller `eval`.
- Dev-servern lyssnar bara på localhost; `dev:lan` är ett uttryckligt val.
- `allowScripts` i `package.json` styr vilka paket som får köra installationsskript.
- Allt som sparas (barnens namn, läxglosor) stannar på enheten. Användarinmatning visas bara som
  React-text – aldrig `dangerouslySetInnerHTML`. Läst data valideras i `parseSavedData` och har tak
  (namnlängd, antal profiler och glosor).
- Talsyntes: `pickVoice` väljer bara röster med `localService` – fjärr-röster skickar texten till en
  server. Ändra inte till webbläsarens standardröst.
- GitHub Pages delar origin (`<användare>.github.io`) mellan kontots alla projekt, och därmed
  localStorage. Ingen kod från tredje part får finnas på någon av kontots Pages-sidor.

## Status (senast uppdaterad 2026-12-23)

Byggt 24–25 nov 2026: Matte → MVP med album → fotbollskort/konfetti → textuppgifter → kategorisystem
+ Geografi (karta) → nivåer → flaggquiz → inställning för antal frågor → säkerhet/CSP → GitHub Pages
→ Svenska (rättstavning) → Engelska (glosor) → hemskärmsikon → profiler och sparande → läxglosor i Engelska → säkerhet (talsyntes) → nya mattemoment:
bråk, ekvationer, klockan, mönster, procent (26 nov) → album 2 med legender, djurkort och upplåsningsfest (28 nov) → hemliga bonuskort (29 nov) → seriefigurer i stället för legender i album 2, med tecknade bilder, och kort bara vid 7 av 10 rätt (29 nov) → album 3: superbilar, bilar, drickor, glass och godis, dinosaurier och maskiner, 72 kort (23 dec) → Historia: quiz och tidslinje för åk 1–6 (23 dec). Lgr22 anger bara stadier; fördelningen per årskurs är vårt förslag.
Layouten är mätt så att ✓ syns utan scroll på iPhone SE (667 px), iPhone 14 och iPad.

Idéer för nästa steg (se även README):
- Geografi: huvudstäder i Europa, Sveriges landskap, omvänt flaggquiz, "fyll hela kartan"
- Historia: Sveriges kungar och drottningar, hemortens historia
- Matte: decimaltal och negativa tal som egna moment, former, omkrets/area, enheter, medelvärde; textuppgifter för bråk och ekvationer
- Uppläsning av frågor (talsyntesen finns redan i `src/game/speech.ts`)
- Album 4: nya djur (insekter, fåglar, svenska djur), rymden, hundraser, världens byggnader; fler bonuskort
