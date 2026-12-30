---
schemaVersion: 1
status: active
currentGoal: Hålla katalogsidan buildapp.se korrekt när projekten bakom dörrarna ändras
nextAction: Patrik loggar in i Search Console och begär indexering av /en/, /grammat/, /bulk/, /dinodeck/ och /valheim/, och slår på Crawler Hints i Cloudflare om han vill
blockers: []
reviewedAt: 2026-12-30
---

# Handoff: buildapp.se

## 2026-12-30: dagens fyra använda som en besökare (grenen `forska17-prov/2026-12-30`, worktree `buildapp-se.github.io-1230hr`) - klar

Hela diffen `a9b4a3f..b315534` läst: inget som inte hör till skyltfönstret. En rättning, Tillbaka från en app visade andra rutor än dem man bläddrat fram till. Detaljer i BACKLOG `## Dagens fyra 2026-12-30, provat som besökare`.

- **Live 2026-12-30 13:57:** Pages-körning 52754599463 lyckades (`2468829`); `u.mjs` 396 av 396 mot buildapp.se.

## 2026-12-30: dagens fyra i skyltfönstret (grenen `forska17/2026-12-30`, worktree `buildapp-se.github.io-1230h`) - klar

Skyltfönstret visar fyra nya saker varje dag och har knappen "Visa fyra andra", på båda språken. Reglerna och hur man lägger till en sak står i CONTEXT.md (Skyltfönstret, Dagens fyra), mätvärden och det som valdes bort i BACKLOG `## Dagens fyra 2026-12-30`.

- **Live 2026-12-30 13:49:** Pages-körning 52753259434 lyckades (`5906583`); `v.mjs` 389 av 389 och `t.mjs` 146 av 146 mot buildapp.se.
- Fälla: `cloneNode` på en `<img loading="lazy">` hämtar den gamla bilden direkt i Chromium. Skapa en ny `<img>` och sätt `loading` före `src`.
- Kvar för Patrik (smak): knappens och radens text, och vilka saker som är med. Skotten i Ådalen 1931, där fem dog, kan hamna bredvid en drink och en dinosaurie; en rad i varje fil att ta bort.

## 2026-12-30: sökfältet använt som en besökare (grenen `forska14-prov/2026-12-30`, worktree `buildapp-se.github.io-1230er`) - klar

Hela diffen `d55a05e..3bca0f9` läst: inget som inte hör till sökfältet. Två rättningar: frågor som "trex", "drinkar" och "lax i ugn" gav inga träffar, och rensakrysset var trasigt i WebKit. Detaljer i BACKLOG `## Sökfält 2026-12-30, provat som besökare`.

- **Live 2026-12-30 07:21:** Pages-körning 52693676661 lyckades (`4ba5041`); `u.mjs` 192 av 192 mot buildapp.se.
- Fälla: WebKit lägger en egen `mask` på `::-webkit-search-cancel-button`; `appearance:none` tar inte bort den.

## 2026-12-30: sökfältet (grenen `forska14/2026-12-30`, worktree `buildapp-se.github.io-1230e`) - klar

Ett sökfält överst på namntavlan öppnar en drink, köttbit, händelse, dinosaurie eller övning direkt, på båda språken. Reglerna och hur `assets/sok.json` byggs om står i CONTEXT.md (Sökfältet), mätvärden och det som valdes bort i BACKLOG `## Sökfält 2026-12-30`.

- **Live 2026-12-30 06:11:** Pages-körning 52692394832 lyckades (`4b7d3f5`); `k.mjs` 744 av 744 mot buildapp.se.
- Fälla: Tillbaka visar träffarna igen bara om webbläsaren sparat sidan i minnet (bfcache). Playwright stänger av det; prova med `channel: 'chromium'` och `ignoreDefaultArgs: ['--disable-back-forward-cache']`.
- Fälla: Chromium och Firefox räknar inte in fältets marginaler i `clientWidth` på ett sökfält.
- Kvar för Patrik: exempelorden i fältet och platsen ovanför rutorna (smak), och om `links.yml` ska vakta att namnlistan är färsk.

## 2026-12-30: skyltfönstret använt som en besökare (grenen `forska11-prov/2026-12-30`, worktree `buildapp-se.github.io-1230br`) - klar

Hela diffen `ba7ddcc..fce361a` läst: inget som inte hör till skyltfönstret. En rättning, en bild som inte laddar döljs i stället för att visa felikonen. Detaljer i BACKLOG `## Skyltfönster 2026-12-30, provat som besökare`.

- **Live 2026-12-30 01:44:** Pages-körning 52648263539 lyckades (`ea0930d`); `blocked.mjs` 32 av 32 mot buildapp.se.
- Fälla: Playwrights WebKit på Windows tabbar inte till länkar, varken med Tab eller Alt+Tab. Prova med `focus()` och Enter.

## 2026-12-30: skyltfönstret (grenen `forska11/2026-12-30`, worktree `buildapp-se.github.io-1230b`) - klar

Fyra bilder ur apparna under namntavlan, på båda språken. Reglerna står i CONTEXT.md (Skyltfönstret), mätvärden och det som valdes bort i BACKLOG `## Skyltfönster 2026-12-30`.

- **Live 2026-12-30 01:29:** Pages-körning 52646044924 lyckades (`3a377df`); `p.mjs` 230 av 231 mot buildapp.se. Den enda avvikelsen, 5 px fel plats efter Tillbaka från Grammat, kom inte igen på 24 upprepade försök.
- Fälla: Grammats köttguide ritar djuret i en SVG (`<image>`), så `document.images` hittar inte bilden.
- Kvar för Patrik (smak): rubriken "Ur apparna" och valet av de fyra bilderna.

## 2026-12-29: genvägarna använda som en besökare (grenen `forska7-prov/2026-12-29`, worktree `buildapp-se.github.io-1229jr`) - klar

Hela diffen `7bb460d..016b22d` läst: inget som inte hör till genvägarna. Tre rättningar: Flaskors rad borttagen (mötte med inloggning), Bulks länk rullar till inköpslistan, AI-raden på `/en/` säger "(in Swedish)". Nu sju dörrar och 17 genvägar. Detaljer i BACKLOG `## Genvägar 2026-12-29, provade som besökare`.

- **Live 2026-12-29 16:13:** Pages-körning 52549632088 lyckades (`ac42d66`); `v.mjs` 356 av 356 och `land.mjs` 12 av 12 mot buildapp.se.
- Fälla: ett test som själv trycker bort inloggningen döljer att besökaren möts av den. Titta på första skärmen.

## 2026-12-29: genvägar under dörrarna (grenen `forska7/2026-12-29`, worktree `buildapp-se.github.io-1229j`) - klar

Åtta dörrar har raden "Prova direkt" och sju dörrtexter är uppdaterade. Reglerna står i CONTEXT.md (Genvägarna), mätvärden och det som valdes bort i BACKLOG `## Genvägar under dörrarna 2026-12-29`.

- **Live 2026-12-29 15:52:** Pages-körning 52545756464 lyckades (`5ab8303`); `v.mjs` 384 av 384 och `t.mjs` 146 av 146 mot buildapp.se.
- Kvar för Patrik (smak): etiketten, knapptexterna och Dinodecks ruta. Dinodeck, Bulk, Beefcake och ./terminal står kvar som "Under arbete".

## 2026-12-29: namntavlan använd som en besökare (grenen `forska-prov/2026-12-29`, worktree `buildapp-se.github.io-1229dr`) - klar

Hela diffen `79022de..34554d9` läst: inget som inte hör till tavlan. En rättning, tidslinjens ruta sa inte att den handlar om arbetarrörelsen. Detaljer i BACKLOG `## Namntavla 2026-12-29, provad som besökare`.

- Fälla: Playwrights `goBack` i WebKit svarar för tidigt från `/valheim/`, eftersom appen kör `replaceState` när den lämnas. Vänta på adressen, Tillbaka fungerar.
- Kvar i ai-repot: engelska besökare möts av svenska (BACKLOG).

## 2026-12-29: namntavlan (grenen `forska/2026-12-29`, worktree `buildapp-se.github.io-1229d`) - klar

Startsidan öppnar med alla tio apparna som saker att göra, på båda språken. Reglerna står i CONTEXT.md (Namntavlan), mätvärden och det som valdes bort i BACKLOG `## Namntavla 2026-12-29`.

- Fälla: ett fast antal kolumner lät långa ord sticka ut ur rutan vid 200 % text på 768 och 1280 px. Kolumnernas minsta bredd är därför i `rem`.
- **Live 2026-12-29 00:04:** Pages-körning 52404463235 lyckades, `t.mjs` 146 av 146 mot buildapp.se.
- Kvar för Patrik: rubriken och de tio raderna (smak), och om förhandsbilderna får kopieras hit.

## 2026-12-23: kvotbatch omgång 4 (grenen `kvot4/2026-12-23`, worktree `buildapp-se.github.io-1223u`) - klar

Sajten använd som en besökare. En rättning (`2384395`, "Swedish only." på två dörrar till) och test av 404-sidan i `check.mjs` (`797130a`), detaljer i BACKLOG `## Kvotbatch 2026-12-23, omgång 4`. Ingen oberoende granskning av diffen: sessionen kunde inte starta en underagent.

- **Live 2026-12-23 11:50:** Pages-körning 51313633240 lyckades; `use.mjs` 216 av 216 och `t.mjs` 1186 av 1186 mot buildapp.se.
- Kvar i app-repona: engelska länkar hit från valheim och dinodeck, Grammats `og.png`.

## 2026-12-23: round 5 review (grenen `kvot5/2026-12-23`, worktree `buildapp-se.github.io-1223n`) - klar

Oberoende granskning av dagens ändringar. Inget återställt. `check.mjs` jämför nu även länkarna i språkparen. Två fynd ligger i app-repona (engelska länkar i valheim, dinodeck och ai; gammal adress i Grammats `og.png`), se BACKLOG `## Kvotbatch 2026-12-23, omgång 5`.

## 2026-12-23: kvotbatch omgång 3 (grenen `kvot3/2026-12-23`, worktree `buildapp-se.github.io-1223g`) - klar

Hela repot läst. Tre rättningar (`a8966a1`, `ca44649`, `105d018`), detaljer i BACKLOG `## Kvotbatch 2026-12-23, omgång 3`.

- **Live 2026-12-23 05:41:** Pages-körning 51249135057 och länkkontrollen 51249137132 lyckades; `t.mjs` 1186 av 1186 mot buildapp.se.
- Fälla: `gh issue list --app <namn>` ger tomt svar utan fel. Filtrera på `author.login` i `--jq`.
- Öppet för Patrik: ska Flaskor gå att hitta i Google? Appen är `noindex` men har en öppen dörr här.

## 2026-12-23: kvotbatch omgång 2 (grenen `kvot2/2026-12-23`, worktree `buildapp-se.github.io-1223c`) - klar

Patriks godkända förslag byggda, detaljer och mätvärden i BACKLOG `## Kvotbatch 2026-12-23, omgång 2`, reglerna i CONTEXT.md. En ny eller ändrad dörr skrivs nu i **två** filer, `index.html` och `en/index.html`; kör `node check.mjs` före commit.

- **Live 2026-12-23 03:47:** Pages-körning 51231304538 och länkkontrollen 51231306008 lyckades (239 länkar, 0 fel); `t.mjs` 1186 av 1186 mot buildapp.se.
- Fälla: `gh workflow run` ger 403 när fel `gh`-konto är aktivt. `links.yml` körs därför också när filen själv ändras.
- Kvar: Search Console (inloggning), Crawler Hints (zonen), mindre förhandsbilder (app-repona), undertiteln (smak).

## 2026-12-23: robots.txt (från tidslinjens kvotbatch)

`robots.txt` har en andra `Sitemap:`-rad, `https://buildapp.se/tidslinje/sitemap.xml` (77 händelsesidor som inte står i den här sajtens `sitemap.xml`). Raden måste ligga här eftersom robots.txt bara läses i domänens rot.

## 2026-12-23: kvotbatch (grenen `kvot/2026-12-23`, worktree `buildapp-se.github.io-1223a`) - klar

- `a383b3f`: dörrikonerna från apparna länkas i 192 px, 124 till 41 KB sammanlagt, samma utseende.
- `9a4e9f9`: Dinodecks dörr säger "över 50 dinosaurier" (appen har 70).
- Policyutkast för Flaskor, Beefcake och Bulk är skrivna men ligger med avsikt utanför det här publika repot, i `C:/dev/aifabriken/runs/2026-12-23-kvotbatch/policyutkast/`. När Patrik godkänt dem läggs sidorna i app-repona och länkas från `integritet.html`.
- **Live 2026-12-23 00:22:** Pages-körning 51196638284 lyckades; `page.mjs`, `facts.mjs` och `icons.mjs` pass mot buildapp.se.
- Push: vanlig `git push origin HEAD:main` fungerar. Kommandot med `gh auth git-credential` under 2026-09-23 ger 403 när ett annat `gh`-konto är aktivt.
- Kvar: touch-ikoner för Tidslinjen och ./terminal (i deras repon), CAA (zonen) och undertiteln (smak).

## 2026-12-09: nattpass 14 (grenen `natt14/2026-12-09`, worktree `buildapp-se.github.io-1209h`) - klar

Inga agentklara BACKLOG-punkter. Tomma lägen och fellägen: första besöket, JavaScript av, tillgångar nere och okända adresser. Ett fel: en okänd adress gav GitHubs engelska standardsida, som scrollade i sidled på mobil och saknade väg tillbaka. Nu `404.html`, detaljer i BACKLOG `## Tomma lägen och fellägen 2026-12-09`.

- Fälla: Windows filsystem skiljer inte på versaler, så `/OM.html` svarar 200 lokalt men 404 live. Testa 404 med en adress som inte finns i någon skrivning.
- **Live 2026-12-09 13:42:** Pages-körning 48314852408 lyckades (`9949885`); `buildapp.se/finns-inte` svarar 404 med den nya sidan, `states.mjs` 28 av 28, `axe.mjs` 8 av 8 och `zoom404.mjs` 72 av 72 pass mot buildapp.se.

## 2026-12-09: nattpass 11 (grenen `natt11/2026-12-09`, worktree `buildapp-se.github.io-1209e`) - klar

Inga agentklara BACKLOG-punkter kvar (samma läge som nattpass 6), inga nya repon i org:en. I stället ett tangentbordspass, som aldrig gjorts, och 200 % text vid 360 px i tre motorer. Två rättningar, detaljer i BACKLOG `## Tangentbord och 200 % text 2026-12-09`:

- `8ad0032`: fokusringen på SV/EN syns (var osynlig på EN på alla tre sidorna).
- `44b1216`: ingen sidledsscroll vid 360 px och 200 % text på någon av sidorna.
- Fälla: `scroll-behavior:smooth` gör att ett tabbstopp mäts mitt i rullningen; mät med `reducedMotion: reduce`.
- **Live 2026-12-09 11:05:** Pages-körning 48277130760 lyckades; `keys.mjs` 756 av 756 och `zoom.mjs` 108 av 108 pass mot buildapp.se.

## 2026-12-08: nattpass 6 (grenen `natt6/2026-12-08`, worktree `buildapp-se.github.io-1208r`) - klar

Inga agentklara BACKLOG-punkter kvar (policyer, ikoner och CAA hör till andra repon eller zonen, undertiteln är smak). I stället dörrtexterna kontrollerade mot apparna live: Sipdeck och Dinodeck angav inaktuella antal, rättat i `74f15b8` (detaljer i BACKLOG `## Natt 2026-12-08`). Övriga påståenden stickprovade utan fel: Tidslinjen tre epoker och 1846, Flaskors gästläge och Vivino.

- **Live 2026-12-09 00:15:** Pages-körning 48184086324 lyckades; `facts.mjs` 4 av 4 pass mot buildapp.se.

## 2026-12-08: nattpass (grenen `natt2/2026-12-08`, worktree `buildapp-se.github.io-1208m`) - klar

Två rättningar på katalogsidan, detaljer i BACKLOG (CLS-punkten under `## Granskning 2026-11-25` och `## Natt 2026-12-08`):

- `b2f4114`: `.door-desc` har `max-width:31.2em` i stället för `52ch`. `ch` följer typsnittet, så spalten var smalare i reservtypsnittet och dörrarna bytte höjd när Plex kom. CLS vid 1440 px engelska 0,0283 till 0,0001 lokalt med typsnitten fördröjda 1,5 s. `same.mjs`: beskrivningarnas lådor lika med live i 10 lägen (320 till 1440 px, sv och en) när typsnitten laddat, alltså ingen synlig ändring.
- `106628d`: `<title>` följer språkknappen på alla tre sidorna.
- Inga nya repon i org:en sedan 2026-12-02, så inga dörrar att lägga till. Övriga öppna punkter kräver andra repon, en zonändring eller ett smakval, som förut.
- **Live 2026-12-08 23:45:** Pages-körning 48177617685 lyckades; `title.mjs` 3 av 3 och `cls.mjs` 6 av 6 pass mot buildapp.se (1440 px engelska 0,0001).
- Fälla: `sed -i` i Git Bash gör om CRLF till LF i hela filen (repot har ingen `.gitattributes`); redigera med Python och `newline=''`.

## 2026-12-02: funktionspass (grenen `feat/2026-12-02`, worktree `buildapp-se.github.io-1202a`) - klar, ingen produktkod ändrad

Inget att bygga. De åtta förslagen för repot i `elwyn-dash/docs/proposals.json` saknar alla svar (`verdict: null`), och inget av dem finns i koden. Öppna BACKLOG-punkter kräver andra repon (policyer, touch-ikoner, mindre ikoner), en zonändring (CAA) eller ett smakval (undertiteln); CLS 0,0086 vid 1440 px ligger under gränsen och märks inte.

- Mätt live 2026-12-02 09:55: Flaskor, Beefcake och Bulk saknar fortfarande policy (`privacy.html`, `integritet.html`, `privacy` och `integritet` under varje app svarar 404), så BACKLOG P2 står kvar.
- Alla 19 `buildapp.se`-adresser i `index.html` (dörrar och ikoner) och alla 15 i `sitemap.xml` svarar 200.

## 2026-11-25: preferenspass (grenen `prefs/2026-11-25`, worktree `buildapp-se.github.io-1125t`) - klar

Mörkt läge, minskad rörelse, 200 % text vid 1280 och 390 px och tvingade färger, plus svensk språkgranskning av alla tre sidorna. Fem rättningar i `1bb8bb4`, detaljer och mätmetod i BACKLOG `## Preferenspass 2026-11-25`. Viktigast: `om.html` och `integritet.html` scrollade i sidled vid 320 och 360 px redan utan zoom, för att skylten inte radbröts.

- Fälla: `flex-wrap` på skylten ensamt bröt mobilhuvudet på index i normal storlek, eftersom radbrytningen räknar med märkets fulla bredd. `.brand{flex:1 1 min-content;max-width:max-content}` behåller layouten; kontrollerat mot live med `same.mjs`.
- Fälla: tvingade färger kan inte avläsas med `getComputedStyle` (värdena skilde sig fast knapparna såg lika ut); skriptet jämför pixlar i stället.
- **Deploy:** första Pages-körningen (45650367730) föll i deploy-steget med HTTP 500 under en GitHub-störning; omkörning gav också 500. Nästa push (`83ef117`, körning 45652340144) deployade. Live 2026-11-25 17:20: `prefs.mjs` 30 av 30 pass mot buildapp.se, sidbredd 320 och 360 px utan sidledsscroll på alla tre sidorna.
- **Kvar:** inget. Engelska texter blandar brittisk och amerikansk stavning (`labour`/`Labor`, `organisational`), utanför passets svenska omfång.

## 2026-11-25: webbläsarpass (grenen `xb/2026-11-25`, worktree `buildapp-se.github.io-1125x`) - klar

Alla tidigare test gick i Chromium. Nu headless WebKit (Playwright, iPhone 13-profil, 390 px med touch) och Firefox 1440 px, plus WebKit och Chromium i samma bredder som jämförelse, ljust och mörkt, mot live. Playwright-core 1.64.1 (webkit-2370, firefox-1555, chromium-1248). Skript utanför repot: `%TEMP%/aifabriken-lanes/xb-buildapp-se.github.io/xb.mjs` och `vf.mjs`. Ingen riktig iPhone är testad.

- Lika i alla fem konfigurationerna på index, om och integritet: ingen sidledsscroll, alla bilder laddar, inga JS- eller konsolfel, språkknappen (tap i WebKit), språket följer med till `om.html`, tillbaka och till en andra flik, `color-mix` i taglinen ger samma färg, bannern "Under arbete" står på två rader, ikoner och titlar i linje. Sidan har inga formulär, datum, dialoger, sticky-huvud, delning, service worker eller IndexedDB att testa.
- Enda synliga skillnaden: WebKit (Playwright) på Windows ritar Big Shoulders Display i tunnaste vikten. Typsnittet är variabelt (`wght` 100 till 900, standard 100), och den här WebKit-builden ritar standardinstansen även med viktintervall i `@font-face` och med `font-variation-settings` i en minimal testsida (`vf.mjs`), medan radbredderna blir desamma som i Chromium och Firefox. Det är buildens rendering, inte sidans kod. Ingen ändring gjord. Fälla för nästa webbläsarpass: jämför inte rubrikernas tjocklek i Playwright-WebKit på Windows.

## 2026-11-25: scenariobuggjakt (grenen `p3/2026-11-25`, worktree `buildapp-se.github.io-1125p`) - klar

Sex scenarier i headless Chromium (`%TEMP%/aifabriken-lanes/p3-buildapp-se.github.io/scenarios.mjs` och `cls.mjs`, utanför repot): bakåtknappen efter språkbyte, två flikar, sparat felvärde, blockerad lagring plus ikoner som inte laddar, breddbyte, CLS med fördröjda typsnitt. Före: 5 av 10 fel, både lokalt och live. Efter: 10 av 10 pass live. Pushat och live via Pages (`38270fe`, `5b92166`).

- Språket läses om vid `pageshow` (bfcache) och `storage` (annan flik), och bara `sv`/`en` godtas ur `localStorage`, på alla tre sidorna. Fälla vid test: Playwright stänger av bfcache (`--disable-back-forward-cache`) och headless-skalet maskerar den; använd `channel: 'chromium'`, `ignoreDefaultArgs` för flaggan och `goBack({ waitUntil: 'commit' })`.
- `--font-mono` har `'Courier New'` före `monospace`: undertiteln bröts annars om från en till två rader när Plex Mono kom. CLS vid 390 px 0,0185 till 0,0006 live.

**Kvar:** CLS 0,0086 vid 1440 px från dörrtexterna (BACKLOG P3, `size-adjust`).

## 2026-11-25: fart, tillgänglighet och metadata (grenen `speed/2026-11-25`, worktree `buildapp-se.github.io-1125s`) - klar

Mätt live med ett headless Playwright-skript (390 px med 4x CPU och Slow 4G, samt 1440 px; LCP, CLS, överföring, renderblockerande begäran, axe-core 4.14.0). Två ändringar, pushade och live via Pages (`26bc551`, `2c29d92`):

- `@font-face` inline i alla tre sidorna plus preload av Big Shoulders och Plex Sans, i stället för `<link>` till `assets/fonts.css`. Renderblockerande 1 till 0, en begäran mindre, CLS på index vid 1440 px 0,0105 till 0.
- `assets/ai-mark.png` 512 px 22 710 B till 216 px palett-PNG 4 254 B, visuellt lika vid 72 px, `?v=4`. De fyra översta ikonerna laddas direkt (de låg ovanför vecket med `loading="lazy"`).

Före och efter, live, 390 px strypt, median av 3 till 4 körningar: LCP index 602 till 588 ms, om 516 till 504, integritet 582 till 584 (LCP är text och styrs av HTML plus CPU, så ingen mätbar vinst där). Index överför 274 till 253 KB, 17 till 16 begäran. axe 0 fel före och efter. Cachehuvuden: inga hashade filer finns (inget byggsteg), allt får `max-age=14400` från zonen, HTML `max-age=600`.

**Kvar:** app-ikonerna i 512 px (BACKLOG P3, hör till app-repona) och CLS 0,018 på mobil (BACKLOG P3). Mätskriptet ligger utanför repot, i `%TEMP%\aifabriken-lanes\speed-buildapp-se.github.io\measure.mjs`.

## 2026-11-24: djuppass (grenen `deep/2026-11-24`, worktree `buildapp-se.github.io-deep-1124`) - klar

Batch 1 hade inte rört repot i dag. BACKLOG: inga öppna P0-P2 som en agent kan stänga; CAA (P3) är en zonändring med risk för Firebase-certifikaten och touch-ikoner hör till app-repona, båda orörda. Mutationstest: inget, repot har ingen kod med tester (ingen `package.json`).

- Dörrarna i takt: alla tio dörrar, ikoner, sitemap-adresser, `robots.txt` och `security.txt` svarar 200 live. Språkchipsen stämmer mot apparna (Dinodeck har EN i källkoden). Tre appar i org:en saknar dörr, `bildfab`, `investeringar` och `wow`, alla `noindex`, alltså olistade med avsikt.
- UX-audit (skillen `ux-audit`): skriptet 6 av 6 pass på index, om och integritet med `--interact`, lokalt via `python -m http.server`. Skärmbilder 390 och 1440 px, ljust och mörkt: ingen sidledsscroll, alla bilder laddar. Ett fynd rättat: ensam mittpunkt i sidfoten på smal skärm (`ecf3d27`). Kontrollskriptet (separator på samma rad som grannarna, 320/390/1440 px, sv/en) fallerade mot live före ändringen och passerar efter.
- `integritet.html` länkar nu Dinodecks och ./terminals policyer (`e825a03`). Versionsnumret (1.4) är inte höjt: bara länkar tillagda, ingen behandling ändrad.
- **Kvar:** Flaskor, Beefcake och Bulk saknar policy fast sidan påstår att alla har en (BACKLOG P2); undertiteln (BACKLOG P3, smak). Fälla: port 5287 användes av en annan workers Dinodeck-server, första UX-körningen mätte fel app. Kontrollera alltid `<title>` på den lokala servern först.

## 2026-11-04: förbättringsrunda (grenen `claude/forbattringar-2026-11-04`, PR #1, mergad 2026-11-04)

Bara buggar, tillgänglighet och felaktig text, inget nytt innehåll.

- Språkknappen anger valt läge med `aria-pressed` på alla tre sidorna. På `index.html` kastade `localStorage` när webbplatsdata är blockerad och knappen slutade fungera; nu `try/catch` som på de andra sidorna.
- "Tillbaka" i sidhuvudet och "Tillbaka till dörrarna" i sidfoten på `om.html` och `integritet.html` är 44 px höga (var 19 och 15 px).
- `/ai` kallas inte längre "Lär dig Claude Code" i `integritet.html`, och metabeskrivningarna säger "AI-bolagen på en karta" i stället för "Claude Code". Policyns versionsnummer (1.4) är inte höjt, bara en länktext ändrades.

Verifierat lokalt i Chromium: axe-core 0 fel på alla tre sidorna, ljust och mörkt, 390 och 1280 px, ingen sidledsscroll. Deployat via Pages vid merge. **Kvar:** undertiteln skiljer sig mellan katalogsidan ("webbappar, spel och guider") och `om.html`/`integritet.html` ("en samling småprojekt"), lämnad till Patrik.

## 2026-10-30: /ai-dörren fick "Två banor"

`ai` bytte ikon 2026-10-29, dörren låg kvar på solsystemet från 2026-10-27. `assets/ai-mark.png` omrenderad 512 px ur `ai/favicon.svg`, `?v=3` i `index.html` för att slå igenom cachen (`?v=2` förbrändes: hämtad före deployen, så Cloudflare cachade gamla bilden under den adressen). Dörrens rubrik och text (SV och EN) omskrivna till "AI: från idé till publicerad sida". **Öppet:** dörrens accent är kvar `#35606F`, och metabeskrivningarna (`index.html:8, 13, 22`) räknar fortfarande upp "Claude Code" som ämne.

## 2026-10-27: ny ikon på /ai-dörren

`assets/ai-mark.png` ersatt med /ai-faviconen (solsystemet), ersatt igen 2026-10-30.

## 2026-10-22: SEO-fynd från Käftsmäll, projekt under arbete sist

Ny sidtitel, canonical, metabeskrivning som räknar upp alla ämnen (även og och twitter), rubrikstruktur (se CONTEXT), "macken" blev "butiken" i Grammat, Beefcake-kortet säger nu att appen fungerar utan konto (gästläget finns sedan 2026-10-03, kortet sa "Kräver inloggning"). De fyra projekten under arbete ligger i en egen sektion sist. Granskningens påstående att alla bilder saknar alt var fel: alla har `alt=""`, rätt för ikoner som upprepar titeln. Verifierat i Chromium 390 och 1280 px: ingen sidledsscroll, alla tio ikoner laddar, rubrikerna i rätt ordning. **Öppet:** metabeskrivningen är bara svensk, språkknappen byter inte head-taggarna.

## 2026-10-22: robots.txt

`/robots.txt` fanns inte (404), påpekat av en extern DeployVet-skanning. Nu `Allow: /` plus `Sitemap:`-rad, live verifierat 200. Gäller hela buildapp.se, även projektsökvägarna. Samma dag blev Beefcake indexerbar och lades i sitemapen (Cartman visas bara inloggad).

## 2026-10-17: dörr till ./terminal

Ny dörr överst (nyast repo): spelet `./terminal` på `buildapp.se/terminal/` (repo `buildapp-se/terminal`, flyttat ur `ai` samma dag), märkt `wip`, bara SV, ikonen är spelets egen `favicon.svg`. Lagt i `sitemap.xml`. Skärmbild kontrollerad i 1280 och 390 px, ingen sidledsscroll.

## 2026-10-10: egna typsnitt, security.txt, Scantide-genomgång

**Live sedan 2026-10-10 15:25** (`56ca548`). Utlöst av en extern Scantide-skanning av buildapp.se, genomgången från elwyn-dash.

- Typsnitten ligger i `assets/fonts/` (fyra woff2, bara latin, samma filer som Google levererade) och laddas via `assets/fonts.css`. Ingen sida anropar Google längre. Verifierat lokalt i Chromium (sex snitt laddade, noll externa värdar) och live (alla filer 200, noll träffar på `googleapis`/`gstatic`/`Google` i de tre sidorna). Vikt 800 används i CSS men finns inte som eget snitt, precis som förut: webbläsaren väljer 900.
- `integritet.html` är version 1.3: Google Fonts struket ur leverantörslistan och ur stycket om överföring, på svenska och engelska.
- `/.well-known/security.txt` finns, kontakt `kontakt@orgutveckling.se`, **går ut 2027-10-10** och måste förnyas före dess.
- `og.source.html` pekar på `assets/fonts.css`. `og-image.png` är inte omrenderad (samma typsnitt, ingen synlig skillnad väntad).

**2026-10-11:** kontaktadressen på sajten är `kontakt@buildapp.se` (förut `kontakt@orgutveckling.se`), i `integritet.html` (nu version 1.4) och `security.txt`. Raderna ovan om 1.3 och den gamla adressen beskriver läget 2026-10-10.

**Zonen, 2026-10-10 18:00:** fyra kvarglömda Strato-poster raderade (35 poster blev 31, buildapp.se och `/sipdeck/` svarar 200 efteråt) . DNSSEC är avstängt med flit (Stratos panel saknar DS-fält, liten vinst). Värden, beslut och resten av DNS-fynden står i `BACKLOG.md` under `## Granskning 2026-10-10`. Skanningens två "medium"-fynd om saknade headers var falsklarm, headerna mäts live.

## 2026-10-06: kontrast i accentfärgad text (nattbatch, grenen `batch/2026-10-06`)

**Live sedan 2026-10-07.** Ändringen (`73b8de2`, byggd på grenen `batch/2026-10-06`) är mergad till `main` och deployad på Patriks order. Backlogpunkten om manuell kontrastkontroll är gjord: alla textelement på `index.html`, `om.html` och `integritet.html` mättes i Chrome (lokala filer, 1100 px, ljust och mörkt, vila och hovring på dörrar och länkar). Före: 49 av 408 mätningar under 4,5:1. Efter: 0 av 408. Tre fel rättade:

- Mörkt läge: taglinen på sex dörrar (Flaskor, Beefcake, Sipdeck, Grammat, AI, Tidslinjen) låg på 2,4 till 2,9:1. `.door` sätter nu `--tag` för alla dörrar, 80 % accent i ljust och 60 % i mörkt. Det stänger den öppna punkten under 2026-09-23 nedan.
- Hovring: sluggen fick ren `--accent` (ned till 1,5:1 för Dinodeck och Valheim) och taglinen tappade kontrast mot den tonade bakgrunden. Sluggen använder nu `--tag`, och Dinodecks och Valheims inline-`--tag` gick från 45 till 40 % accent.
- `om.html` och `integritet.html`: länkarna i mörkt läge låg på 4,27:1 och "Tillbaka" vid hovring på 3,82:1. Mörk `--accent` ändrad från `#C9576A` till `#D97083`.

Synlig effekt, nu live: taglines är en aning mörkare i ljust läge och tydligt ljusare i mörkt. Inte mätt: 360 px, fokusläge via tangentbord (samma regler som hovring), och axe är inte omkört. Kontrollskriptet låg i sessionens temp-katalog och är inte sparat i repot (inget byggsteg här); metoden är WCAG:s kontrastformel på beräknad textfärg mot sammanlagd bakgrund.

Övriga öppna backlogpunkter rördes inte: touch-ikoner per app hör hemma i apparnas egna repon, säkerhetsheaders sätts i Cloudflare, och "håll dörrarna i takt" är löpande underhåll utan ny app att lägga till.

## 2026-10-06: banner över riktiga ikoner

De tre dörrarna under arbete visar nu appens egen ikon med bannern "Under arbete" lutad över (`ec7f236`), i stället för helskylten nedan. Ikonerna länkas direkt: `dinodeck/icons/icon-512.png`, `bulk/icon-512.png`, `beefcake/icons/icon-512.png`. Verifierat live: 360 px mörkt engelska och 1100 px ljust svenska, nio dörrar, ingen sidscroll, bannertext 12 px utan klippning, 9 px luft till titeln. Bannern låg först mitt på ikonen och dolde motivet; flyttad till ikonens nederkant samma dag (`top:86%`, `8d84867`), så de övre 59 % av ikonen är fria (mätt live på 1100 px ljust, mobil inte ommätt). Den enradiga bannern krävde att raden sköts 28 till 32 px åt höger; ersatt samma dag av en tvåradig banner utan förskjutning (`top:92%`, `0ab04ab`). Mätt live på 360 px engelska och 1100 px svenska: alla nio ikoner och titlar på samma vänsterkant, 10 px luft till texten på mobil, 53 till 60 % av ikonen fri. Accentpricken `.knob` är borttagen från alla nio dörrar samma dag, se `CONTEXT.md`. **Känt:** Bulks och Beefcakes mörka ikoner smälter in i sidan i mörkt läge.

## 2026-10-03: tre dörrar under arbete

Dinodeck (överst), Bulk (tvåa) och Beefcake (efter Flaskor) har dörrar med skylten "Under arbete" i stället för ikon (`2cd2345`), regeln står i `CONTEXT.md`. Accenter ur respektive app: Dinodeck `#f2a03d`, Bulk `#137738` (appens `--deal` i sRGB), båda med `--tag` eftersom de inte når 4,5:1 mot `--wall`, Beefcake `#b8202f` (appens `--accent-strong`). Verifierat live på 360 px, engelska, ljust läge: nio dörrar, ingen sidscroll, skylttexten 12 px utan klippning, taglines 4,59 till 7,80:1. Mörkt läge är bara sett på provsidan, inte live. `/dinodeck/` och `/bulk/` ligger i `sitemap.xml` (Beefcake var `noindex` till 2026-10-22, nu indexerbar och i sitemapen). **Öppet:** meta-beskrivningen räknar inte upp de nya projekten och inte heller Flaskor. Provsidan `wip-skyltar.html` (Codex, tre rundor, även bannervarianterna D1 till D3 för skylt över en ikon) var aldrig committad och raderades 2026-10-06.

## 2026-09-24: tryckytor (UX-audit från aifabriken)

`ux-checks.mjs` (via aifabriken `tools/audit-run.mjs ux`) gav **fail** på Fitts:
"Integritetspolicy" i sidfoten var 16 px hög, under WCAG 2.5.8:s 24 px. Rättat:
`.foot-link` är inline-block med 14 px vertikal padding och understrykning via
`text-decoration` (en border hade hamnat under paddingen), SV/EN-knapparna har
`min-height` och `min-width` 44 px på alla tre sidorna. Lokalt 6 av 6 på
startsidan; undersidornas "Tillbaka"-länkar är kvar som warn (luft runt, klarar
WCAG). Skärmbild av sidfot och sidhuvud granskad.

## 2026-09-23: Flaskors dörr
Överst (nyast), accent `#85444F`, ikon `buildapp.se/flaskor/pwa-512x512.png`, chip SV, plus `/flaskor/` i `sitemap.xml` (`27d4dc5`). Verifierat lokalt (sex dörrar, bilden laddar, sv/en, ingen sidscroll) och live. **Fälla:** `git push` hänger här, remote-URL:en bär `Elwyndaz@` och Git Credential Manager väntar på en osynlig ruta. Fungerar: `git -c credential.helper= -c credential.helper='!gh auth git-credential' push https://github.com/buildapp-se/buildapp-se.github.io.git main`. **Öppet:** i mörkt läge har taglinen i accentfärg cirka 2,5:1 mot `--wall` för Grammat och Flaskor, `--tag` finns bara för ljust läge.

## 2026-09-16: Lighthouse-kontrasten

Sekundärfärgen `--ink-2` mörkare i ljust läge (index, om, integritet), AI-dörrens
accent `#35606F` (den enda av fem under 4,5:1), loggans `aria-label` borta så att
den synliga texten är namnet. `ba39ea6` och `fdbd92e`, Pages-deployade, mätt
live: Lighthouse a11y 100.

## Läget

Live på `https://buildapp.se/`. Sidan är en katalog som länkar vidare till de
fristående småprojekten. Domänen är inte en produkt, den är huset.

Designkoncept, tokens och regler för att lägga till en dörr står i `CONTEXT.md`
(det finns ingen `PROJECT.md`, den referensen var fel).

## Recent work

**2026-09-15: Valheim Food Planner fick en dörr, och alla dörrar visar språk.**

- Valheim var olistad bara medan den byggdes. Dörren ligger sist, ikonen är en kopia av appens V-märke i `assets/valheim-mark.svg`.
- Språkchips per dörr, verifierade mot live-sajterna: Sipdeck och AI har språktoggel (SV, EN), Grammat och Tidslinjen är bara svenska, Valheim bara engelska.
- Ember-accenten `#d8a13a` klarar inte kontrast som textfärg på ljus vägg, så taglinen använder `--tag`. Kontrollerat i Playwright vid 1280 och 390 px.

**2026-09-14: Valheim Food Planner i policylistan.**

- `integritet.html` version 1.2 länkar till `/valheim/privacy.html` (sv + en). Policyn ligger i repot `buildapp-se/valheim`. Valheim har ingen dörr på startsidan än, olistad med avsikt.

**2026-08-27, kväll: Cloudflare Web Analytics påslaget för hela zonen.**

- Valet "Enable, JS snippet automatically injected" under Observe → Web
  Analytics → Manage site. Cloudflare injicerar `beacon.min.js` i all proxyad
  HTML under `buildapp.se`, alltså även `/sipdeck/`, `/grammat/`, `/ai/` och
  `/tidslinje/`. Verifierat med curl mot roten. Ingen kodändring, inget att
  underhålla. Beaconen rapporterar till `buildapp.se/cdn-cgi/rum`.
- `integritet.html` (sv + en, version 1.1) beskriver tjänsten: cookiefri, ingen
  enhetsidentifiering, berättigat intresse. Motsvarande text ligger i varje
  projekts policy i respektive repo, ändrade samma kväll.
- **Gräns:** bara sidvisningar, inga events. Adblockers stoppar beaconen, räkna
  med 20–40 % underrapportering. Ingen CSP sätts i zonen idag; införs en måste
  `static.cloudflareinsights.com` in i `script-src`.

**2026-08-27, senare: engelsk policy och en rättad dörrbeskrivning.**

- `integritet.html` finns nu på svenska och engelska, med samma språkväljare och
  samma `buildapp-lang`-nyckel som katalogsidan, så valet följer med mellan sidorna.
- **Dörrtexten för `/ai` var fel efter att den sajten ändrades.** Den lovade
  "Bocka av det du gått igenom och rösta fram det bästa", men röstningen och
  avbockningen togs bort ur `/ai` samma dag. Texten beskriver nu filtren och
  listvyn i stället. Kontrollera dörrtexterna mot projekten när de ändras, de
  ligger i ett annat repo och följer inte med automatiskt.



**2026-08-27: integritetspolicy, ingen av sajterna hade informationsplikt.**

- Ny `integritet.html` i katalogsidans gatu- och skyltdesign. Täcker Cloudflare,
  GitHub Pages, Google Fonts och `localStorage`-nyckeln `buildapp-lang` som
  språkväljaren använder. Länkar vidare till de fyra projektens egna policyer,
  eftersom de behandlar olika mycket och katalogsidan inte kan tala för dem.
- Sidfotslänk tillagd i `index.html`, tvåspråkig via `data-sv`/`data-en`.
- **Ingen cookiebanner, och det är avsiktligt.** Samtyckeskravet i lagen om
  elektronisk kommunikation triggar på lagring eller läsning på besökarens enhet.
  Språkvalet är nödvändigt för en funktion besökaren själv begär och är därför
  undantaget. GDPR:s informationsplikt gäller ändå, och den fyller policyn.
- `og.source.html` sparad enligt konventionen i syskonrepona, med
  renderingskommandot i en kommentar högst upp. Mallen låg tidigare bara i en
  temp-katalog.

**Öppet beslut:** Web Analytics är inte påslaget. Slås det på måste avsnittet
Cookies i `integritet.html` uppdateras först, eftersom det i dag påstår att sidan
inte laddar någon analystjänst.


**2026-08-27: länkförhandsvisningen saknades helt.**

- `index.html` hade varken `og:`- eller `twitter:`-taggar, så delade länkar
  renderades utan bild och utan titel bortom `<title>`.
- Full uppsättning tillagd, plus `assets/og-image.png` (1200x630) i sajtens egen
  stil: skyltfont, väggfärger, gatuband och de fyra dörrslugsen i sina accentfärger.
- Bilden renderas från en HTML-mall via `npx playwright screenshot
  --viewport-size=1200,630`. Mallen ligger inte i repot. Ska bilden göras om,
  återskapa mallen från tokens i `CONTEXT.md`.
- `og:image:width`, `height` och `type` är med. Utan dem hämtar skraparen bilden
  och mäter den själv, vilket är varför en förhandsvisning ibland dyker upp först
  vid andra delningen.

**Rättelse samma dag:** det här repot påstod i både `HANDOFF.md` och `BACKLOG.md` att
undersidorna saknade `og:image`. Fel. Kontroll mot live visar att `/sipdeck`,
`/grammat`, `/ai` och `/tidslinje` alla har egen 1200x630 PNG med
`summary_large_image`. Undersidorna bor i **egna repon** som deployas under samma
domän, så när de fick sina delningsbilder uppdaterades aldrig det här repots
dokument. Påståenden om undersidor kontrolleras mot live, inte mot den här filen.

- Katalogsidan byggd med arkitektonisk skyltning som koncept: varje undersida är en
  dörr i sin egen färg nerför en betongkorridor.
- Egen favicon som byter färg via `prefers-color-scheme` inbyggt i SVG:n, med
  PNG-fallback för äldre webbläsare och apple-touch-icon för iOS.
- Självhostad kopia av AI-appens märke under `assets/`, eftersom den appen inte har
  någon egen ikon på sin egen domän.
- Språktoggel med `data-sv` och `data-en`, val sparas i localStorage.

## Verification

- Sidan svarar 200 på `https://buildapp.se/`.
- Ikonerna för sipdeck, grammat och tidslinje refereras direkt från deras egna
  sökvägar under `buildapp.se`, alltså ingen dubblering.

## Unresolved details

- Undersidorna lånar fortfarande `buildapp.se`:s touch-ikoner. Egen `og:image` har
  de däremot, det påståendet var fel, se rättelsen under Recent work.
- Säkerhetsheaders saknas, eftersom GitHub Pages ignorerar `_headers`. Löses med en
  Transform Rule i Cloudflare tillsammans med de andra Pages-sajterna. Se
  säkerhetsrepot.

## Regler att följa när en dörr läggs till

1. Hämta appens **egen** accentfärg och riktiga ikon. Uppfinn aldrig en ny här.
2. Kopiera ett helt `.door`-block och byt `--accent`, ikon, titel, tagline,
   beskrivning, slug och förhandsbild (färdiga dörrar).
3. Skriv beskrivningen sanningsenlig. Påstå inga funktioner som inte finns, det har
   blivit fel en gång.
4. Ordningen är nyast repo överst.
   Lägg till samma app på namntavlan överst (`nav.board`), på samma plats i ordningen.
5. Lägg in dörren i både `index.html` och `en/index.html`, uppdatera `sitemap.xml` med
   `<lastmod>` (dagen då sidan senast ändrades på riktigt) och kör `node check.mjs`.

⚠️ `CNAME`-filen är genererad av GitHub från Pages-inställningen för custom domain.
Rör den aldrig manuellt.

## Resume here

Katalogsidans delningsbild är klar men **inte pushad**. Verifiera i produktion efter
push, och kör Facebooks Sharing Debugger så cachen töms.

Undersidornas `og:image` behöver inget arbete, de har redan egna. Enda kvarvarande
grafikpunkten är touch-ikoner per app, vilket är kosmetik.

## Granskning 2026-09-16

Cross-project audit run from elwyn-dash (session 5 in the daily note). Results written to `## Audits` in CONTEXT.md, findings appended to BACKLOG.md under `## Granskning 2026-09-16`. Headers on buildapp.se and the TLS grade are zone-level and are fixed once in Cloudflare, not here.

## Automated audit batch, 2026-10-06

Cross-project run from elwyn-dash with aifabriken `tools/audit-suite.ts` (headers, npm audit, secrets, Actions, markup, axe at one mobile viewport; TLS and Lighthouse not run). Results are the `(automated)` lines under `## Audits` in CONTEXT.md, findings under `## Granskning 2026-10-06` in BACKLOG.md. Markup pass; axe 0 violations with 5 contrast nodes left for manual review. Headers fail is the shared buildapp.se CSP without `script-src` (zone Transform Rule, owned by elwyn-dash `docs/security.md` §Open 11), not something this repository can fix. No application code or deployment changed. `reviewedAt` was left alone: the goal and next action above were not reviewed.

## 2026-12-11, utläggsregeln

- "Resume here" ovan är inaktuellt: delningsbilden `assets/og-image.png` kom till `main` 2026-08-27 (`a8eb730`) och svarar 200 på buildapp.se. GitHub Pages lägger ut vid push till `main`, så inget väntar på utlägg.
