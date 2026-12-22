# Project context

## Product intent

Katalogsida som länkar vidare till de fristående småprojekten. Domänen är inte en
produkt, den är huset, och varje undersida är en dörr.

## Architecture

- Allt ligger i `index.html`: inline CSS plus en liten vanilla JS-snutt för
  språktoggeln. Inget byggsteg, inga beroenden, samma mönster som grammat, sipdeck
  och ai.
- Org root-repo för `buildapp-se`, GitHub Pages från branch `main`, rot.
- `favicon.svg` är självbärande och byter färg via `prefers-color-scheme` inbyggt i
  SVG:n. `assets/icon-32.png` är fallback för äldre webbläsare och `icon-192.png`
  är apple-touch-icon, eftersom iOS inte stödjer SVG-favicons.
- `assets/ai-mark.png` och `assets/valheim-mark.svg` är självhostade kopior (Valheims
  ikon finns bara som data-URI i dess HTML). `ai-mark.png` (216 px palett-PNG, 4 254 B,
  transparenta hörn; dörren visar 72 px gånger 3 i pixeltäthet) är en rendering av `favicon.svg` i repot `ai` ("Två banor"). Byter /ai ikon
  måste den renderas om här i 216 px, och `?v=` i `index.html` höjas: Cloudflare och webbläsare
  cachar filen i 4 timmar. Hämta inte den nya `?v=`-adressen före deployen, då cachas
  den gamla bilden under den. Övriga appars ikoner refereras direkt via `buildapp.se`, i 192 px-varianten (512 px är tre gånger tyngre utan synlig vinst i 52 till 72 px).
- `404.html` visas av GitHub Pages för varje okänd adress på org-roten, på vilket djup som helst, med status 404. Den är `om.html`:s skal med `noindex` och bara absoluta sökvägar (`/assets/...`); en relativ sökväg går sönder på `/a/b/c`. Ändras skylten, typsnitten eller språkskriptet i `om.html` gäller samma ändring här.

```mermaid
graph LR
  USER[Webbläsare]
  CF[Cloudflare framför buildapp.se]
  PAGES[GitHub Pages org-rot]

  subgraph SITE["buildapp.se"]
    INDEX[index.html katalog]
    OM[om.html och integritet.html]
    ASSETS[assets/ ikoner och typsnitt]
  end

  APPS[Appar under buildapp.se/namn]

  USER --> CF
  CF --> PAGES
  PAGES --> INDEX
  PAGES --> OM
  INDEX --> ASSETS
  INDEX -->|dörrar| APPS
```

## Stack

- Frontend: en `index.html` med inline CSS och lite vanilla JS för språktoggeln, inga beroenden
- Kod: HTML, CSS, JavaScript, inget byggsteg
- Typsnitt: självhostade i `assets/fonts/`. `@font-face`-reglerna står inline i varje sidas `<head>` (ingen renderblockerande CSS-fil) med preload av Big Shoulders och Plex Sans; `assets/fonts.css` har samma regler och används bara av `og.source.html`, håll dem i takt
- Data: ingen backend, inga hemligheter
- Hosting: GitHub Pages, org-rot-repot från `main`, buildapp.se bakom Cloudflare

## Constraints

- ⚠️ `CNAME` är GitHub-genererad från Pages-inställningen för custom domain. Rör den
  aldrig manuellt.
- Beskrivningen av en app måste vara sanningsenlig. Påstå aldrig funktioner som
  inloggning eller sparande om appen inte har dem; det har blivit fel en gång.
- GitHub Pages ignorerar `_headers`, så säkerhetsheaders måste sättas i Cloudflare.

## Important decisions

- Designkonceptet är arkitektonisk skyltning och adressplakett, inte en
  mjukvarustartup.
- Varje dörr använder appens **egen** accentfärg och **riktiga** ikon, aldrig en ny
  illustration och aldrig en skärmdump.
- En dörr till ett projekt under arbete har klassen `wip` och bannern `.wip-banner` ("Under arbete" / "Work in progress") lutad över nederkanten av appens riktiga ikon, så att motivet syns ovanför (Patrik 2026-10-06: Dinodeck, Bulk, Beefcake; helskylten utan ikon från 2026-10-03 är ersatt). Bannern sticker ut några pixlar utanför ikonrutan, så `.wip` släpper rutans klippning och flyttar rundningen till bilden. Texten står på två rader (`&#10;` i `data-sv`/`data-en`) för att bannern ska rymmas i marginalen: ikon och titel ska stå i linje med de färdiga dörrarna, flytta aldrig raden för skyltens skull (Patrik 2026-10-06). Statusen läses upp en gång via `.sr-only` i `.door-body`; bannerns text är `aria-hidden`. När projektet är klart: ta bort `wip`, bannern och `.sr-only`-raden.
- Loggan och faviconen använder endast `--ink` och `--wall`, aldrig en apps
  accentfärg, så att varumärket förblir neutralt.
- Ingen build-time-i18n. Varje översatt textnod har `data-sv` och `data-en`.
- Ordningen på dörrarna är nyast repo överst, med undantag för Valheim Food Planner som ligger sist bland de färdiga (Patriks val 2026-09-15). Dörrar under arbete ligger i en egen sektion efter alla färdiga, under rubriken `h2.section-label` "Under arbete", också de nyast överst (Patrik 2026-10-22). Klart projekt: flytta dörren upp bland de färdiga och byt titeln från `h3` till `h2`.
- Rubrikstruktur (2026-10-22, efter en extern SEO-granskning): `h1` är ordmärket plus undertiteln "webbappar, spel och guider", färdiga projekts titlar är `h2`, projekt under arbete `h3`. Dörrens rad och kropp är `div`, inte `span`, eftersom en rubrik inte får ligga i en `span`. Sidtiteln är "Webbappar, spel och guider | buildapp.se", canonical pekar på `https://buildapp.se/`.
- Varje dörr visar vilka språk appen finns på som chips under sluggen (`.door-langs`, SV och/eller EN). Chipsen följer appen, inte katalogsidans språkval, så kontrollera dem när en app får eller tappar ett språk.

## Designtokens

CSS custom properties i `:root`, ljust och mörkt via `prefers-color-scheme`.

- `--wall`, `--wall-2`, `--surface`: betong och kalksten. Ljust `#DFDDD5`,
  `#D2CFC5`, `#EAE8E0`. Mörkt `#18181A`, `#222224`, `#201F1F`.
- `--ink`, `--ink-2`: text. Ljust `#211F1A` och `#56534A`. Mörkt `#EDEAE2` och `#9C978A`.
- Typsnitt: **Big Shoulders Display** för rubriker och wordmark, kondenserad
  skyltkänsla. **IBM Plex Sans** för brödtext. **IBM Plex Mono** för url-slugs och
  språktoggel.

Varje `.door` sätter `--accent` inline med appens egen färg. Text i accentfärg (taglinen och sluggen vid hovring) använder aldrig `--accent` direkt utan `--tag`, accenten blandad med `--ink`: 80 % accent i ljust läge och 60 % i mörkt, satt i stilmallen på `.door`. Det håller 4,5:1 både mot `--wall` och mot hovringens tonade bakgrund. En ljus accent som ändå inte når dit sätter en egen `--tag` inline med 40 % accent, som Dinodeck och Valheim (Bulk har 45 %). Räkna om kontrasten när en dörr får en ny accent. `om.html` och `integritet.html` har en egen `--accent` för länkar, `#9E2B3E` i ljust och `#D97083` i mörkt. Accenten syns i taglinen och vid hovring, och går igen i appens egen ikon. Accentpricken `.knob` i ikonrutans hörn är borttagen (Patrik 2026-10-06): rutans klippning dolde den på alla dörrar utom de under arbete.

## Environments and operations

`git push` till `main`, GitHub Pages bygger automatiskt på ungefär trettio sekunder.
Ingen backend, inga hemligheter.

## Audits
Read by the cockpit Audits tab. One `- Label: YYYY-MM-DD, result` per check; conventions in elwyn-dash `docs/security.md`.

- OWASP Top 10: 2026-10-30, warn, code review (Mistral Large, medium and high checked by Claude), no live probe; 0 high, 2 medium: zone CSP lacks script-src, catalog shares origin with account-bearing apps
- Headers: 2026-09-16, pass, 6 of 6 on buildapp.se via a host-scoped Transform Rule on the zone, measured after the change
- Search Console: 2026-10-22, warn, sitemap last read 2026-10-17 (valid, 0 errors), resubmitted 2026-10-22 with beefcake. Indexed: /, /ai/, /sipdeck/, /terminal/. Discovered not indexed: /tidslinje/. Unknown to Google: /grammat/, /flaskor/, /bulk/, /dinodeck/, /valheim/. 90 days: 46 impressions, 3 clicks, "buildapp" ranks 2,5
- TLS: 2026-09-16, pass, SSL Labs A+ on buildapp.se, TLS 1.2 minimum and HSTS since today
- Lighthouse: 2026-09-16, pass, a11y 100 after the contrast and link-name fixes, best practices 100, SEO 100 (mobile, no perf)
- Markup: 2026-09-16, pass, W3C 0 errors on / and om.html, 0 broken links (LinkedIn answers 999 to scripts)
- npm audit: 2026-09-24, n/a, no package.json
- Secrets: 2026-09-24, pass, gitleaks 0 findings in 40 commits
- Actions: 2026-09-24, n/a, no GitHub Actions workflows
- WCAG 2.2 AA: 2026-11-25, warn, axe 4.14.0 0 violations on index, om and integritet live at 390 and 1440 px (color-contrast incomplete on 5 to 6 nodes on index, checked by hand 2026-10-06); keyboard pass 2026-12-09 in Chromium, Firefox and WebKit at 360, 390 and 1440 px, pass after the SV/EN focus ring fix
- UX: 2026-11-24, warn, 6 of 6 script checks pass (index, om, integritet, --interact; was 6 of 6 on 2026-09-24), screenshot review 390 and 1440 px light and dark done; footer orphan separator at 390 px fixed; open: subtitle differs between index and om/integritet (Similarity, taste)
- Headers (automated): 2026-10-27, pass, 6 of 6 on buildapp.se, Observatory B+ on buildapp.se
- npm audit (automated): 2026-10-06, n/a, No package.json in repository; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a/buildapp-se.github.io.json
- Secrets (automated): 2026-10-06, pass, 2 targets; 0 failed, 0 blocked; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a/buildapp-se.github.io.json
- Actions (automated): 2026-10-06, n/a, no GitHub Actions workflows; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a/buildapp-se.github.io.json
- Markup (automated): 2026-10-06, pass, 1 targets; 0 failed, 0 blocked; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a2/buildapp-se.github.io.json
- WCAG 2.2 AA (automated): 2026-10-06, blocked, 1 targets; 0 failed, 1 blocked; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a2/buildapp-se.github.io.json
- OG image: 2026-10-25, pass, 1200x630 PNG, https://buildapp.se/assets/og-image.png
- Database: 2026-10-25, none, static site
- ZAP baseline: 2026-10-27, n/a, static site on GitHub Pages with no server, cookies or forms; headers, TLS and markup are covered by their own columns, so a passive ZAP scan would repeat them
- Dependabot: 2026-10-29, pass, 0 open alerts
- Performance: 2026-12-08, pass, CLS on index with fonts delayed 1,5 s, local, median of 3: 1440 px en 0,0283 to 0,0001 and sv 0,0095 to 0,0032 after `.door-desc` max-width moved from ch to em. 2026-11-25: live at 390 px with 4x CPU and Slow 4G: LCP index 588 ms, om 504, integritet 584 (median of 3, text LCP, unchanged within noise from 602/516/582 before); CLS index 0,018 mobile, 0 desktop (was 0,011), and later the same day with fonts delayed 1,5 s: 390 px 0,0185 to 0,0006 (mono fallback), 1440 px 0,0086; render-blocking requests 1 to 0; index transfer 274 to 253 KB. 2026-12-23: the six app PNG icons went from 124 to 41 KB (192 px variants), largest is Dinodeck at 13 KB
