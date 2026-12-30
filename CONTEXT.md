# Project context

## Product intent

Katalogsida som länkar vidare till de fristående småprojekten. Domänen är inte en
produkt, den är huset, och varje undersida är en dörr.

## Architecture

- Varje sida är en egen HTML-fil med inline CSS. Skript finns bara på de två startsidorna
  (sökfältet och skyltfönstret) och i `404.html` (språket). Inget byggsteg, inga beroenden.
- **Varje språk har en egen adress** (Patrik 2026-12-02, byggt 2026-12-23): `/` är alltid
  svensk, engelskan ligger i `/en/`. Paren är `index.html` och `en/index.html`, `om.html`
  och `en/about.html`, `integritet.html` och `en/privacy.html`, hopkopplade med `hreflang`
  (`x-default` är engelskan). SV/EN är vanliga länkar. En ändring görs därför i två filer,
  och `node check.mjs` fallerar när CSS, länkar, dörrar, `hreflang` eller sitemap skiljer sig. Den kör också `404.html`:s skript.
- `.github/workflows/links.yml` kör lychee varje måndag morgon mot alla sidor och
  `sitemap.xml`, och öppnar eller fyller på ärendet "Trasiga länkar på buildapp.se". GitHub
  stänger av schemat efter 60 dagar utan aktivitet i repot.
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
- `404.html` visas av GitHub Pages för varje okänd adress på org-roten, på vilket djup som helst, med status 404. Den är `om.html`:s skal med `noindex` och bara absoluta sökvägar (`/assets/...`); en relativ sökväg går sönder på `/a/b/c`. Eftersom en enda fil visas för alla adresser är den ensam om att ha båda språken, och väljer med ett skript: engelska under `/en/` och för webbläsare som inte är svenska. Ändras skylten eller typsnitten i `om.html` gäller samma ändring här.

```mermaid
graph LR
  USER[Webbläsare]
  CF[Cloudflare framför buildapp.se]
  PAGES[GitHub Pages org-rot]

  subgraph SITE["buildapp.se"]
    INDEX[index.html och en/index.html, katalog]
    OM[om och integritet på två språk]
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

- Frontend: statiska HTML-filer med inline CSS, skript bara på startsidorna och i `404.html`, inga beroenden
- Kod: HTML och CSS, inget byggsteg; `check.mjs` (Node, inga beroenden) jämför språkparen, `sok.mjs` (Node, inga beroenden) bygger `assets/sok.json`
- Typsnitt: självhostade i `assets/fonts/`. `@font-face`-reglerna står inline i varje sidas `<head>` (ingen renderblockerande CSS-fil) med preload av Big Shoulders och Plex Sans; `assets/fonts.css` har samma regler och används bara av `og.source.html`, håll dem i takt. `Big Shoulders Fallback` är Arial i 62 % bredd (`size-adjust`), så att rubriker och skylt tar samma plats innan typsnittet kommit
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
- **Namntavlan** (`nav.board`, 2026-12-29) ligger överst i `main` med en ruta per app: ikon, vad man gör där ("Snurra fram en drink") och appens namn. Rutorna följer dörrarnas ordning, med projekt under arbete i en egen lista. **En ny, flyttad eller ändrad dörr kräver samma ändring på tavlan i båda filerna**, `check.mjs` fallerar annars. En ruta får länka djupare än dörren (`#/hjul`, `#/allas`, `#/utmaning`), men bara till en adress som är provad live utan konto. Språkchipet visas bara när appen saknar sidans språk. Den ska rymmas helt på första skärmen vid 360x800, 393x852 och 1280x800. Texten säger vad appen handlar om: tidslinjens ruta måste nämna arbetarrörelsen, `check.mjs` vaktar det. Ikonerna laddas inte lat.
- **Sökfältet** (`.search` överst på namntavlan, 2026-12-30) hittar namnen inne i apparna och öppnar just den saken. Rutorna på tavlan söks direkt i sidan; resten ligger i `assets/sok.json`, som hämtas först när någon använder fältet. Frågan lämnar aldrig sidan och sparas inte (`integritet.html` lovar det). Fältet är `hidden` tills skriptet visar det, så utan JavaScript ser sidan ut som förut. Skriptet är likadant i båda filerna, texterna står i `data-`attribut, och träffraderna är kopior av rutorna på tavlan.
  - **`node sok.mjs` bygger om filen, `node sok.mjs --check` säger om den är gammal.** Inget kör det av sig självt: kör `--check` när du ändrar dörrar eller när en app fått eller tappat innehåll. Källorna är publika: Sipdecks `drinks.json`, Grammats `guide.json` och `starter.json` live, samt `events.json`, `dinos.ts`, `dinos-won.ts` och `exerciseDb.json` ur respektive repo på GitHub. Indexera aldrig de delade recepten i Grammats Worker: de är användarnas och kostar kvot.
  - En ny app med egna adresser för sina delar behöver en grupp i `sok.mjs`. Adresserna ska vara provade live utan konto. Valheim, Bulk, ./terminal, AI och Flaskor har inga och hittas bara som app.
  - `alias` i `sok.mjs` är för det folk kallar en sak när titeln säger något annat (händelsen 1909 heter "Den stora strejken 1909", inte "Storstrejken"; Tyrannosaurus rex kallas "trex").
  - Orden i raden under namnet ("i ugn", "sous vide", "drink") räknas bara ihop med minst ett ord ur namnet: "lax i ugn" träffar, "utmaning" ensamt gör det inte. Ger frågan inget provas den utan sista bokstaven i långa ord, sedan utan de två sista (böjningar och felstavade slut).
  - Orden som föreslås i fältet och vid noll träffar måste ge träffar, `check.mjs` vaktar det.
- **Skyltfönstret** (`section.window`, "Ur apparna" / "From inside the apps", 2026-12-30) ligger mellan namntavlan och första dörren: fyra av apparnas egna bilder, länkade direkt från appen som förhandsbilderna, och varje ruta öppnar just den saken. Fyra nya varje dag, och knappen "Visa fyra andra" byter alla på plats (nästa punkt). Fyra olika appar, samma adresser och bilder på båda språken; `check.mjs` vaktar plats, antal, app, accent, språkchip och "under arbete". Rutans bild ska vara samma som möter besökaren i appen. **När en app byter en adress eller bild, öppna rutan igen:** en `#/adress` som slutat fungera svarar ändå 200, så varken `check.mjs` eller `links.yml` märker det (en borttagen bildfil ser `links.yml`, men bara för de fyra i HTML:en: lychee läser inte skriptets bilder). Bildytan har drinkbildens bakgrundsfärg `#FFFAF4` i båda lägena. Ett nytt historiskt foto kräver att `imageCredit` i tidslinjens `events.json` tillåter det och att källan står på sidan man kommer till. Saknas bilden döljs den (`onerror`, `visibility`), så att rutan behåller sin yta och fungerar som textlänk utan webbläsarens felikon.
  - **Dagens fyra** (2026-12-30) väljs av skriptet sist i sektionen ur `pools`, fyra handskrivna listor (13 drinkar, 8 dinosauriekort, 4 djur, 7 händelser). Rutan visar rad `n` i sin lista, runt och runt; `n` är besökarens lokala datum räknat i dagar, och varje tryck på knappen lägger till ett. Alla börjar alltså med samma fyra samma dag och inget slumpas. Antalet tryck ligger i flikens historik (`history.state`), så att Tillbaka från en app och omladdning visar rutorna man bläddrat fram till; en ny flik börjar om. De fyra i HTML:en visas bara utan JavaScript och måste finnas i listorna.
  - En ny rad: öppna adressen live som ny besökare först, skriv den i båda filerna (skriptet är likadant), bildens riktiga mått, högst två rader namn vid 360 px. Bara Dinodecks åtta startkort (resten måste vinnas), och Pteranodon får inte kallas dinosaurie. Bara foton märkta Public domain, med källan på händelsens sida. `check.mjs` vaktar att adressen finns i `assets/sok.json` och att bilden hör till den.
  - Skriptet ska stå direkt efter rutorna och skapa nya `<img>` med `loading` före `src`. Annars hämtas de fyra bilderna i HTML:en i onödan (`cloneNode` gör det i Chromium).
  - `.pane-body` har plats för två rader namn, så att rutorna inte byter höjd mellan trycken. Knappen är 44 px att trycka på men ritas 34, för att bilderna ska ligga kvar på första skärmen.
- **Genvägarna** (`.door-try`, "Prova direkt" / "Try it now", 2026-12-29) är en rad med 1 till 3 länkar direkt efter en dörr, var och en till en bestämd sak i appen. Raden ligger efter `</a>` eftersom länkar inte får ligga i varandra, och i linje med dörrens text (samma `clamp`-värden som ikonen och mellanrummet i `.door-row`; ändras de, ändra båda). **En ny dörr behöver sin rad i båda filerna**, om appen har adresser som går att öppna utan konto. `./terminal` och Valheim har ingen rad, för de har inga egna adresser för sina delar, och Flaskor ingen, för en ny besökare möts av inloggningen på varje adress; flera knappar till samma startsida är aldrig ett alternativ. Länka inte till `/flaskor/#/topplistan` (kräver konto), `/beefcake/aret` (tom för en gäst) eller `/dinodeck/#/scen` utan djur (tom scen). Inga priser och inget "Nytt" i texterna. Bulks inköpslista ligger långt ned på sin sida, så länken slutar på `#:~:text=Inköpslista` (webbläsaren rullar till ordet); byter Bulk rubriken öppnas sidans topp i stället. AI-guiderna finns bara på svenska även i appens engelska läge, därför "(in Swedish)" på `/en/`. `check.mjs` vaktar plats, antal, app, accent och etikett, men varken den eller `links.yml` märker om en `#/adress` slutar fungera, bara att sidan svarar: **när en app byter en adress, öppna länken igen.** Korta knapptexter gör att två ryms bredvid varandra på mobilen.
- De färdiga dörrarna visar dessutom appens egen `og:image` som liten förhandsbild (`.door-preview`, Patrik 2026-12-02, byggt 2026-12-23), länkad direkt från appen och med `loading="lazy"`. Svarar bilden fel tas den bort (`onerror`), så att dörren ser ut som förut. Dörrar under arbete har ingen förhandsbild.
- En dörr till ett projekt under arbete har klassen `wip` och bannern `.wip-banner` ("Under arbete" / "Work in progress") lutad över nederkanten av appens riktiga ikon, så att motivet syns ovanför (Patrik 2026-10-06: Dinodeck, Bulk, Beefcake; helskylten utan ikon från 2026-10-03 är ersatt). Bannern sticker ut några pixlar utanför ikonrutan, så `.wip` släpper rutans klippning och flyttar rundningen till bilden. Texten står på två rader (radbrytning i texten) för att bannern ska rymmas i marginalen: ikon och titel ska stå i linje med de färdiga dörrarna, flytta aldrig raden för skyltens skull (Patrik 2026-10-06). Statusen läses upp en gång via `.sr-only` i `.door-body`; bannerns text är `aria-hidden`. När projektet är klart: ta bort `wip`, bannern och `.sr-only`-raden och lägg till en `.door-preview`.
- Loggan och faviconen använder endast `--ink` och `--wall`, aldrig en apps
  accentfärg, så att varumärket förblir neutralt.
- Ingen build-time-i18n: texten skrivs för hand i båda filerna. `data-sv` och `data-en` finns bara kvar i `404.html`. Sidorna sparar inget i webbläsarens lagring (skyltfönstret minns bara antalet tryck i flikens historik).
- `index.html` har `WebSite`-märkning (JSON-LD) med namnet "buildapp.se". Google läser webbplatsnamnet bara på startsidan, så den ska inte upprepas i `/en/`.
- Synpunkter går till `kontakt@buildapp.se` via `mailto:` i sidfoten och på om-sidan. Cloudflare döljer adressen i HTML:en och återställer den med ett eget skript.
- `<lastmod>` i `sitemap.xml` är dagen då sidan senast ändrades på riktigt, aldrig automatiskt dagens datum: Google slutar annars lita på värdet. Appars datum tas ur apprepots senaste synliga ändring. En app som är `noindex` (Flaskor) ska inte stå där; listan finns i `check.mjs`. Blir Flaskor indexerbar: ta bort den ur listan och lägg till raden i sitemapen.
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

- OWASP Top 10: 2026-12-23, warn, all source files read in full plus live headers; 0 high. Injection: no user input, 404.html only compares the path and language. Workflow: write access limited to issues, both actions pinned to a commit. Same 2 medium as 2026-10-30: zone CSP lacks script-src (measured live), catalog shares origin with account-bearing apps
- Headers: 2026-12-23, pass, 6 of 6 on buildapp.se via a host-scoped Transform Rule on the zone
- Search Console: 2026-10-22, warn, sitemap last read 2026-10-17 (valid, 0 errors), resubmitted 2026-10-22 with beefcake. Indexed: /, /ai/, /sipdeck/, /terminal/. Discovered not indexed: /tidslinje/. Unknown to Google: /grammat/, /flaskor/, /bulk/, /dinodeck/, /valheim/. 90 days: 46 impressions, 3 clicks, "buildapp" ranks 2,5
- TLS: 2026-12-23, pass, SSL Labs A+ on buildapp.se
- Lighthouse: 2026-12-23, pass, mobile, live, one run each: / performance 99, /en/ 91 (LCP 3,4 s, the previews), a11y, best practices and SEO 100 on both
- Markup: 2026-12-23, pass, html-validate 11.16.3 (standard) 0 errors on all 7 HTML files; W3C not rerun, its site now stops scripts with a challenge
- npm audit: 2026-09-24, n/a, no package.json
- Secrets: 2026-12-23, pass, gitleaks 0 findings in 126 commits
- Actions: 2026-12-23, pass, zizmor 0 findings on links.yml
- WCAG 2.2 AA: 2026-12-23, pass, axe 4.14.0 0 violations live on the six pages and 404 at 360, 393 and 1280 px, light and dark; language links by keyboard, 200 % text and no sideways scroll in Chromium, Firefox and WebKit. Full tab-order pass 2026-12-09, not rerun
- UX: 2026-12-23, warn, script 7 of 7 after "Back" on the English pages went from 43 to 44 px, screenshot review 393 and 1280 px; open: subtitle differs between index and om/integritet (Similarity, taste)
- Headers (automated): 2026-12-23, pass, 6 of 6 on buildapp.se, Observatory B+ on buildapp.se
- npm audit (automated): 2026-10-06, n/a, No package.json in repository; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a/buildapp-se.github.io.json
- Secrets (automated): 2026-10-06, pass, 2 targets; 0 failed, 0 blocked; evidence C:/dev/aifabriken/.runs/audits/2026-10-06-batch-a/buildapp-se.github.io.json
- OG image: 2026-10-25, pass, 1200x630 PNG, https://buildapp.se/assets/og-image.png
- Database: 2026-10-25, none, static site
- ZAP baseline: 2026-10-27, n/a, static site on GitHub Pages with no server, cookies or forms; headers, TLS and markup are covered by their own columns, so a passive ZAP scan would repeat them
- Dependabot: 2026-10-29, pass, 0 open alerts
- Performance: 2026-12-23, warn, live at 390 px with 4x CPU and Slow 4G, median: index text visible 0,5 to 0,7 s as before, but LCP 604 ms to 2,5 s and transfer 179 to 686 KB since the app previews (reserved space, no shift). om LCP 556 ms. CLS with fonts delayed 1,5 s, local: 0,24 on index at 360 px and 0,18 to 0,21 on om and integritet at 390 px to at most 0,0012 on all pages at 360, 390 and 1280 px, after the fallback font got the same width as Big Shoulders
- Mutation: 2026-12-23, n/a, static HTML, the only code is check.mjs and the 404.html script, which check.mjs runs (7 of 7 hand-made faults in 404.html caught)
- Git history: 2026-12-23, warn, all 134 commits searched for e-mail addresses, phone numbers, personal identity numbers and street addresses: file contents only hold the public contact addresses, but 56 commits carry a private e-mail address as author
