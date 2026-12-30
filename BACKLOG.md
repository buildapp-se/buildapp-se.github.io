# Backlog

## Grafik

- [x] `og:image` för katalogsidan, `assets/og-image.png` (2026-08-27). Renderad från
  en HTML-mall i sajtens egen stil med `npx playwright screenshot`, mallen ligger inte
  i repot.
- [x] Eget `og:image` per undersida. **Punkten var redan gjord när den skrevs.**
  Kontrollerat live 2026-08-27: `/sipdeck`, `/grammat`, `/ai` och `/tidslinje`
  serverar alla en egen 1200x630 PNG med `summary_large_image`. Undersidorna bor i
  egna repon som deployas under samma domän, så deras fixar syntes aldrig här.
  Kontrollera undersidor mot live, aldrig mot det här repots dokument.
- [ ] Eventuellt egna touch-ikoner per app, i stället för att låna `buildapp.se`:s. Mätt live 2026-12-23: bara Tidslinjen och ./terminal saknar `apple-touch-icon`. Ikonen (180 px PNG ur `favicon.svg`) och länken görs i de två app-repona.

## Säkerhet

- [x] (gjord 2026-09-16, mätt live igen 2026-10-10) Säkerhetsheaders via en Transform Rule i Cloudflare. GitHub Pages ignorerar
  `_headers`, så det går inte att lösa i repot. Samma åtgärd som för de andra
  Pages-sajterna, se säkerhetsrepot.

## Underhåll

- [x] (löpande regel, i takt 2026-12-23: org:ens 14 repon jämförda, bara `bildfab`, `investeringar` och `wow` saknar dörr och alla tre är `noindex`; regeln står i CONTEXT.md) Håll dörrarna i takt med projekten. En ny app betyder ett nytt `.door`-block
  med appens egen accentfärg och riktiga ikon, placerat enligt nyast-överst-regeln.

## Granskning 2026-09-16

Fynd från cockpitens granskningskolumner (Lighthouse mobil, W3C, UX-skript, headers, TLS, OWASP). Mätvärdena står under `## Audits` i CONTEXT.md.

- [x] `[P3]` (rättad 2026-09-16: `--ink-2` #6E6A5D till #56534A i ljust läge på tre sidor, AI-dörrens accent #35606F, loggans aria-label borta; a11y 100 live) Lighthouse: färgkontrast under 4,5:1 och en länk vars synliga text inte ingår i det tillgängliga namnet (a11y 96).

## Granskning 2026-10-06

Fynd från den automatiska sviten (aifabriken `tools/audit-suite.ts`: headers, npm audit, secrets, Actions, markup, axe). Mätvärdena står som `(automated)`-rader under `## Audits` i CONTEXT.md.

- [x] `[P3]` (rättad 2026-10-06, `73b8de2` på grenen `batch/2026-10-06`, mergad till `main` och live 2026-10-07) WCAG: axe hittar 0 fel men kan inte avgöra kontrasten på 5 element. Kontrollen gjord i Chrome på alla tre sidorna, ljust och mörkt, vila och hovring: 49 av 408 textmätningar låg under 4,5:1, alla 408 klarar gränsen efter rättningen. Detaljer i `HANDOFF.md`.

## Granskning 2026-10-10

Fynd från en extern Scantide-skanning, kontrollerade mot live-DNS. Alla tre är zoninställningar i Cloudflare och rör varje app på buildapp.se.

- [x] (2026-10-10 18:00) Fyra kvarglömda Strato-poster från 2026-07-21 raderade ur zonen: SRV `_autodiscover._tcp` (`100 443 autoconfigure.strato.de`, prio 0), CNAME `autoconfig` mot `autoconfigure.strato.de` (proxied), MX `*.buildapp.se` mot `smtp.rzone.de` (prio 5), TXT `_domainkey` med `o=~; t=y; r=dkim@rzone.de`. Värdena står här så att de går att återskapa.
- [x] (2026-10-11) Sajten anger `kontakt@buildapp.se` i stället för `kontakt@orgutveckling.se` (`integritet.html` version 1.4 på svenska och engelska, `security.txt`). Email Routing vidarebefordrar adressen till Patriks verifierade privata adress, catch-all är av. Resend används bara för `beefcake.buildapp.se` och `familjehubben.buildapp.se`.
- [x] (2026-10-10) `[wontfix]` DNSSEC: beslut att hoppa över. Stratos kundpanel saknar DS-fält för domäner med externa namnservrar, så det kräver supportärende eller flytt av domänen. Vinsten är liten med HTTPS och HSTS på plats, och en felaktig eller kvarglömd DS gör hela domänen onåbar. Påslaget och avstängt igen i Cloudflare samma dag, ingen DS lades någonsin hos registraren.
- [ ] `[P3]` CAA-post saknas. **Fälla:** `auth`, `beefcake`, `flaskor` och `sipdeck` är DNS only-CNAME till Firebase (`web.app`), som utfärdar egna certifikat. En CAA på apex ärvs av dem, så en för snäv post kan stoppa förnyelsen av Sipdecks inloggningsdomän. Låg vinst mot den risken.
- [x] (2026-10-11) HSTS har `includeSubDomains` (zoninställning i Cloudflare, `max-age=15552000`, ingen preload). Mätt live på `buildapp.se`, `hemmaplan` och `cockpit`. Firebase-värdarna (`sipdeck`, `auth`, `beefcake`, `flaskor`) skickar egen HSTS på ett år. Följd: ingen underdomän på zonen kan köras utan HTTPS.
- [x] (2026-10-11) `[wontfix]` DMARC `rua`: bortvald av Patrik. DMARC är redan `p=reject`, `rua` ger bara XML-rapporter i inkorgen. Ta upp igen om någon förfalskar mejl från domänen.
- [x] (2026-10-10, `56ca548`) Google Fonts ersatt med egna filer, `security.txt` tillagd.

## Granskning 2026-11-24

UX-audit (ux-checks 6 av 6 pass, skärmbildsgranskning 390 och 1440 px, ljust och mörkt) och en dörr-i-takt-kontroll mot live.

- [x] `[P3]` (rättad 2026-11-24, `ecf3d27`) Sidfoten på `index.html` vid 390 px svenska och 320 px engelska: mittpunkten stod ensam sist på raden och "Om oss" ensam på nästa. Under 30rem står "Fortsättning följer." på egen rad och länkarna på nästa.
- [x] `[P3]` (rättad 2026-11-24, `e825a03`) `integritet.html` "Projekten bakom dörrarna" saknade Dinodecks och ./terminals policyer, båda live 200. Länkade på svenska och engelska.
- [ ] `[P2]` `integritet.html` säger att varje projekt bakom en dörr har en egen policy, men Flaskor, Beefcake och Bulk har ingen (ingen fil i repona, inga träffar live). Flaskor och Beefcake har konton. Policyn skrivs i respektive app-repo, sedan läggs länken här. Mätt igen 2026-12-02: fortfarande 404 för alla tre. Utkast skrivna 2026-12-23 med källrad i koden för varje påstående, väntar på Patriks svar och läsning innan de läggs i app-repona. Rättelse 2026-12-23: Flaskor har en integritetstext i själva appen (på inloggningen och under Konto), men ingen egen adress att länka till.
- [ ] `[P3]` Undertiteln skiljer sig: "webbappar, spel och guider" på `index.html`, "en samling småprojekt" på `om.html` och `integritet.html` (Similarity). Smakfråga, Patrik väljer.

## Granskning 2026-11-25

Fart, tillgänglighet och metadata, mätt live med headless Chromium: 390 px med 4x CPU-strypning och Slow 4G, plus 1440 px. Siffrorna står under `## Audits` i CONTEXT.md.

- [x] `[P3]` (rättad 2026-11-25, `26bc551`) `assets/fonts.css` var den enda renderblockerande begäran på alla tre sidorna. Reglerna står nu inline med preload av två typsnitt: renderblockerande 1 till 0, CLS på index vid 1440 px 0,0105 till 0. LCP oförändrad inom brus (index 602 till 588 ms, median).
- [x] `[P3]` (rättad 2026-11-25, `2c29d92`) `assets/ai-mark.png` var 512 px och 22 710 B för en 72 px ikon; nu 216 px palett-PNG, 4 254 B, `?v=4`. De fyra översta dörrikonerna (ovanför vecket vid 390 px) laddas inte längre lat. Index överför 274 till 253 KB.
- [x] Metadata kontrollerad, inget att rätta: unik titel och beskrivning, `lang="sv"`, canonical, `og:image` 1200x630 och favicon på alla tre sidorna; ingen PWA, alltså inget manifest. axe-core 4.14.0: 0 fel på alla tre sidorna i båda bredderna.
- [x] `[P3]` (rättad 2026-12-23, `a383b3f`: apparna hade redan 192 px-varianter live, länkarna bytta; sex ikoner 123 925 B till 41 036 B) Dörrikonerna från apparna är 512 px PNG men visas i 52 till 72 px: Dinodeck 47 KB, Grammat 22 KB, Sipdeck 17 KB, Beefcake 15 KB. Sex app-PNG:er väger sammanlagt 124 KB (uppmätt med curl). En mindre variant görs i respektive app-repo: regeln är att länka appens riktiga ikon, så filen skapas där, inte här.
- [x] `[P3]` (rättad 2026-11-25, `5b92166`) CLS 0,018 på index vid 390 px: undertiteln i sidhuvudet stod på en rad i reservtypsnittet (Consolas på Windows) och på två i IBM Plex Mono, så `main` flyttades 16,8 px när typsnittet kom. `--font-mono` har nu `'Courier New'` före `monospace` (samma teckenbredd som Plex Mono) på alla tre sidorna. Live med typsnitten fördröjda 1,5 s: 390 px 0,0185 till 0,0006 (svenska) och 0,0002 (engelska).
- [x] `[P3]` (rättad 2026-12-08, `b2f4114`) CLS 0,0086 på index vid 1440 px med typsnitten fördröjda 1,5 s. Orsaken var inte radbrytningen i sig utan `.door-desc{max-width:52ch}`: `ch` är nollans bredd i det typsnitt som just används (0,6 em i Plex, 0,556 em i Arial), så textspalten var 31 px smalare innan Plex kom. Nu `31.2em`, samma bredd i Plex. Lokalt, median av 3: 1440 px engelska 0,0283 till 0,0001, svenska 0,0095 till 0,0032; 1280 px 0,025 till 0,0002 och 0,0089 till 0,0020. Kvar på svenska: Grammats beskrivning blir en rad längre i Plex. Ett metrikanpassat reservtypsnitt (`size-adjust` på Arial, 99 till 105 %) provades och gav ingen CLS-vinst, så det lades inte in.

## Scenarier 2026-11-25

Headless Chromium med bfcache påslaget, mot lokal server och live. Skriptet ligger utanför repot (`%TEMP%/aifabriken-lanes/p3-buildapp-se.github.io/scenarios.mjs`), 10 av 10 pass live efter rättningen, 5 fel före.

- [x] `[P2]` (rättad 2026-11-25, `38270fe`) Bakåtknappen: byter man till engelska på `om.html` och går tillbaka visade katalogsidan svenska, eftersom webbläsaren återställer den ur bfcache utan att köra skriptet igen. Språket läses nu om vid `pageshow` med `persisted`.
- [x] `[P3]` (rättad 2026-11-25, `38270fe`) Två flikar: språkbyte i en flik slog inte igenom i den andra förrän omladdning. Nu via `storage`-händelsen.
- [x] `[P3]` (rättad 2026-11-25, `38270fe`) Ett sparat värde i `buildapp-lang` som inte är `sv` eller `en` gav ingen aktiv knapp, och på `om.html` och `integritet.html` dolde det all text. Ingen känd kod skriver ett sådant värde (ingen app i `C:\dev` använder nyckeln); nu faller sidan tillbaka på webbläsarens språk.
- [x] Utan fel: blockerad lagring plus ikoner som inte laddar (knappen fungerar, inga JS-fel), breddbyte 1440, 320, 768 och 390 px utan sidledsscroll.

## Webbläsarpass 2026-11-25

Headless WebKit (Playwright, iPhone 13-profil) och Firefox 1440 px jämförda med Chromium, live, ljust och mörkt. Detaljer i `HANDOFF.md`.

- [x] Inga skillnader som drabbar en besökare: layout, bilder, språkknapp, språk över navigering, tillbaka och flikar, `color-mix` lika i alla tre motorerna. Rubriktypsnittet ritas tunt i Playwrights WebKit på Windows även i en minimal testsida med `font-variation-settings`, alltså buildens rendering och ingen sidbugg. Riktig iPhone inte testad.

## Preferenspass 2026-11-25

Headless Chromium mot lokal server: mörkt läge, `reducedMotion: reduce`, 200 % text (rotens `font-size`) vid 1280 och 390 px, `forcedColors: active`, alla tre sidorna på svenska och engelska. Skript utanför repot: `%TEMP%/aifabriken-lanes/prefs-buildapp-se.github.io/prefs.mjs` (30 kontroller) och `same.mjs` (lådor mot live i normal storlek). Före: 14 fel, efter: 30 av 30 pass.

- [x] `[P2]` (rättad 2026-11-25, `1bb8bb4`) `om.html` och `integritet.html` scrollade i sidled vid 320 och 360 px även utan zoom (sidbredd 366 px live): skylten med SV/EN och "Tillbaka" radbröts inte. `.sign-row` får radbrytas och `.brand` krymper först (`flex:1 1 min-content;max-width:max-content`), så index ser ut som förut i 320 till 1280 px.
- [x] `[P3]` (rättad 2026-11-25, `1bb8bb4`) Tvingade färger: aktiv SV/EN-knapp såg likadan ut som den inaktiva på alla tre sidorna. Nu `Highlight`/`HighlightText`.
- [x] `[P3]` (rättad 2026-11-25, `1bb8bb4`) `index.html` hade `scroll-behavior:smooth` även med minskad rörelse. Nu bara under `prefers-reduced-motion: no-preference`.
- [x] `[P3]` (rättad 2026-11-25, `1bb8bb4`) 200 % text vid 390 px: sidhuvudet och långa ord (`static.cloudflareinsights.com`, "ARBETARRÖRELSENS") gick utanför skärmen. Radbryts nu.
- [x] `[P3]` (rättad 2026-11-25, `1bb8bb4`) Språk: Flaskors dörr "dela källaren med de du bor med" blev "med dem du bor med". Övrig svensk text genomläst utan fel: inga tankstreck, datum "11 oktober 2026", inga decimaltal.
- [x] Mörkt läge utan fel: ingen vit blixt (bakgrunden mörk innan sidan laddat klart), all text minst 4,5:1 (3:1 för stor text), alla ikoner laddar.

## Natt 2026-12-08

Headless Chromium mot lokal server och live. Skript utanför repot: `%TEMP%/aifabriken-lanes/natt2-buildapp-se.github.io/` (`cls.mjs`, `title.mjs`, `same.mjs`, `i18n.mjs`).

- [x] `[P3]` (rättad 2026-12-08, `106628d`) Flikens titel stod kvar på svenska när man valde EN, på alla tre sidorna, fast `<html lang>` blev `en`. Hittat med `i18n.mjs` (svensk och engelsk version jämförda). `<title>` har nu `data-sv`/`data-en` och följer språkknappen: "Web apps, games and guides", "About us", "Privacy policy". Sökmotorer läser fortfarande den svenska titeln i HTML:en. `title.mjs` fallerade live före och passerar lokalt efter.
- [x] `[P2]` (rättad 2026-12-09, `74f15b8`) Två dörrar påstod fel antal. Sipdeck: "92 cocktails", men live `buildapp.se/sipdeck/drinks.json` har 245 drinkar; nu "Över 200 drinkar" / "Over 200 drinks", så texten håller när katalogen växer. Dinodeck: "30 dinosaurier", men appens metabeskrivning live säger "50 dinosauriekort" och dinodecks `CONTEXT.md` 8 startkort plus 42 som vinns; nu 50. Hittat och kontrollerat med `%TEMP%/aifabriken-lanes/natt6-buildapp-se.github.io/facts.mjs` (läser antalen live och jämför med dörrtexten, sv och en, 390 och 1440 px): 8 fel live före, 4 av 4 pass lokalt efter. Fälla: dörrtexter med siffror blir inaktuella när apparna växer, kontrollera dem mot live i varje dörr-i-takt-pass.

## Tangentbord och 200 % text 2026-12-09

Headless Chromium, Firefox och WebKit (Playwright 1.64) mot lokal server, alla tre sidorna, 360, 390 och 1440 px. Skript utanför repot: `%TEMP%/aifabriken-lanes/natt11-buildapp-se.github.io/` (`keys.mjs`: varje tabbstopp i DOM-ordning, synligt och med synlig fokusändring i pixlar, Enter och mellanslag på SV/EN; `zoom.mjs`: ingen sidledsscroll i 100 och 200 % text, sv och en).

- [x] `[P2]` (rättad 2026-12-09, `8ad0032`) Tangentbordsfokus på EN-knappen syntes inte alls, och fokus på SV syntes bara som ett streck inne i EN-halvan, på alla tre sidorna. Pillens `overflow:hidden` klippte den yttre fokusringen. Nu ritas ringen inuti knappen i textens färg och följer pillens rundning. `keys.mjs`: 27 fel av 756 före, 756 av 756 efter; ofokuserad knapp i stort sett pixellik (kantutjämning på SV:s rundade kant skiljer).
- [x] `[P3]` (rättad 2026-12-09, `44b1216`) Sidledsscroll vid 360 px och 200 % text: på index kunde dörrens `/slug` och språkchips inte radbrytas (sidbredd 382 px), på `om.html` och `integritet.html` gick "Tillbaka" utanför (362 px). Alla tre motorerna. Förra passet mätte 200 % bara vid 390 px. `zoom.mjs`: 12 fel av 108 före, 108 av 108 efter; `same.mjs` (lådor mot live i normal storlek, 320 till 1280 px) oförändrat.
- [x] Utan fel: tabbordningen följer DOM:en i Chromium och Firefox, och Enter och mellanslag byter språk med fokus kvar på knappen. WebKit tabbar som Safari som standard bara till knappar, inte länkar, och Firefox rullar inte fram ett delvis synligt tabbstopp helt; båda är webbläsarens beteende på alla sajter, inte sidans.

## Tomma lägen och fellägen 2026-12-09

Headless Chromium mot en lokal server som svarar som Pages (okänd adress ger `404.html` med status 404) och mot live. Skript utanför repot: `%TEMP%/aifabriken-lanes/natt14-buildapp-se.github.io/` (`states.mjs`: första besöket utan sparat språk med svensk, engelsk och tysk webbläsare, JavaScript av, `/assets/` och favicon nere, 1440 px, och okända adresser vid 320, 390 och 1440 px; `server.mjs`; `axe.mjs`; `zoom404.mjs` och `keys404.mjs` är nattpass 11:s skript riktade mot 404-sidan).

- [x] `[P2]` (rättad 2026-12-09) En felstavad adress (`buildapp.se/sipdek`, `/finns-inte`, `/a/b/c`) gav GitHubs engelska standardsida "Page not found · GitHub Pages": 700 px bred, så den scrollade i sidled på mobil (320 och 390 px), ingen länk tillbaka till katalogen och inget språkval. Nu `404.html` i husets skylt, svenska och engelska via samma språkval, länk till dörrarna, `noindex`. `states.mjs`: 10 fel av 28 live före, 28 av 28 lokalt efter; axe 0 fel (ljust och mörkt, 390 och 1440 px, sv och en), `zoom404.mjs` 72 av 72 och `keys404.mjs` 288 av 288 i Chromium, Firefox och WebKit.
- [x] Utan fel: första besöket utan `localStorage` väljer svenska för `sv-SE` och engelska för `en-US` och `de-DE`, med rätt knapp aktiv; med JavaScript av visas svensk text på alla tre sidorna (engelskan är dold, språkknapparna gör inget); med ikoner, typsnitt och favicon blockerade finns rubrik och länkar kvar utan skriptfel. Sidan hämtar inga data, så det finns inga tomma listor, laddningsindikatorer eller formulär att driva till fel.

## Kvotbatch 2026-12-23

Headless Chromium mot live-adressen med sidans HTML utbytt. Skript utanför repot: `%TEMP%/aifabriken-lanes/kvot-buildapp-se.github.io/`.

- [x] `[P3]` (rättad 2026-12-23, `a383b3f`) Dörrikonerna laddas i 192 px i stället för 512. `icons.mjs` (393 px i 3x och 1280 px i 1x och 2x, ljust och mörkt): alla sex svarar 200, dörrarnas lådor oförändrade, medelskillnad per ikon högst 1,38 av 255.
- [x] `[P2]` (rättad 2026-12-23, `9a4e9f9`) Dinodecks dörr sa 50 dinosaurier, men appen har 70 kort sedan 2026-12-22. Nu "över 50" / "over 50", så texten håller när fler läggs till. `facts.mjs` räknar korten i appens live-kod: fel före, pass efter. Sipdecks "Över 200" stämmer (245), liksom de åtta startkorten.
- [x] `page.mjs`: 360, 393 och 1280 px, svenska och engelska: ingen sidledsscroll, axe 0 fel, inga skriptfel.

## Kvotbatch 2026-12-23, omgång 2: godkända förslag

Skript utanför repot: `%TEMP%/aifabriken-lanes/kvot2-buildapp-se.github.io/` (`t.mjs`: sex sidor och 404 i Chromium, Firefox och WebKit vid 320, 360, 393 och 1280 px, ljust och mörkt, axe, 200 % text, språklänkar med tangentbord och bakåt; `f.mjs`: sidfot och trasig förhandsbild; `cls.mjs`; `lcp.mjs`).

- [x] Engelskan på egen adress (förslag 64e4f10b87970fa8, byggt 2026-12-23, `4417145`): `/en/`, `/en/about.html`, `/en/privacy.html` med egna metataggar och `hreflang` åt båda håll, SV/EN är länkar, `/` alltid svensk. Integritetspolicyn är version 1.5, eftersom språkvalet inte längre sparas i webbläsaren. `t.mjs` 1186 av 1186 pass live, `check.mjs` jämför språkparen.
- [x] `WebSite`-märkning (förslag 15694fa7197909bd, byggt 2026-12-23, `4417145`), bara på `/`.
- [x] Veckokontroll av länkar och ikoner (förslag 59090886502bd75f, byggt 2026-12-23, `0de99d3`): `links.yml`, första körningen 51231306008 på GitHub utan fel. Lokalt före utlägg fångade samma kommando de adresser som ännu inte fanns. Steget som öppnar ärendet har inte körts på riktigt, eftersom inget var trasigt.
- [x] `<lastmod>` i `sitemap.xml` (förslag 3f7c2d53c5cf870b, första halvan, byggt 2026-12-23, `4417145`).
- [ ] "Begär indexering" i Search Console för `/grammat/`, `/bulk/`, `/dinodeck/` och `/valheim/` (förslag 3f7c2d53c5cf870b, andra halvan), gärna också `/en/`. Kräver Patriks inloggning. `/flaskor/` struken 2026-12-23: appen är `noindex`, så en begäran avvisas.
- [ ] Crawler Hints i Cloudflare-zonen (förslag d1f0ea53807f13e5). Zoninställning, görs inte av en batch.
- [x] Förhandsbild på de sex färdiga dörrarna (förslag 9758ed83fc19990c, byggt 2026-12-23, `4417145`). Ingen sidledsscroll vid 320 och 360 px.
- [x] Länken "Synpunkter" i sidfoten och ett stycke på om-sidan (förslag bf09e90740c5fbce, byggt 2026-12-23, `4417145`).
- [x] `[P2]` (rättad 2026-12-23, `403587d`) Skylten hoppade 45 px på mobil när typsnittet kom: reservtypsnittet var bredare, så SV/EN hamnade på en egen rad först. Fanns före den här omgången (om.html live 0,153). CLS med typsnitten fördröjda 1,5 s: upp till 0,24 före, högst 0,0012 efter.
- [ ] `[P3]` Förhandsbilderna är apparnas `og:image` i 1200 px (sammanlagt 624 KB, AI-guiden 297 KB) men visas i 240 px. På långsamt mobilnät är den första klar efter 2,5 s; texten syns lika snabbt som förut. `fetchpriority="high"` på den första provades och gav inget. En variant på 480 px görs i respektive app-repo, som för ikonerna.

## Kvotbatch 2026-12-23, omgång 3: hela repot läst

Alla källfiler lästa i sin helhet (sju HTML-sidor, `check.mjs`, `links.yml`, sitemap, robots, `security.txt`, SVG:er, typsnitts-CSS, `og.source.html`). Skript utanför repot: `%TEMP%/aifabriken-lanes/kvot3-buildapp-se.github.io/` (`t.mjs`, `claims.mjs`).

- [x] `[P2]` (rättad 2026-12-23, `ca44649`) Veckokontrollen av länkar hade öppnat ett nytt ärende varje måndag i stället för att fylla på det öppna: `gh issue list --app` hittar inget, eftersom gh skickar `app/github-actions` som användarnamn. Provat med gh 2.102.0 mot två främmande publika repon med ett känt öppet ärende från en app: tomt svar före, rätt nummer (11777 och 128) efter. Nu jämförs avsändaren i svaret. `actions/checkout` är samtidigt låst till en commit (zizmor: 1 fynd före, 0 efter). Körning 51249137132 lyckades, men steget som öppnar ärendet har fortfarande inte körts på riktigt.
- [x] `[P3]` (rättad 2026-12-23, `a8966a1`) `sitemap.xml` bad Google indexera `/flaskor/`, som är `noindex, nofollow` med avsikt (Flaskors CONTEXT). Raden borttagen, `check.mjs` fallerar om den kommer tillbaka. Övriga 17 adresser och alla i tidslinjens sitemap kontrollerade live: ingen annan är `noindex`.
- [x] `[P3]` (rättad 2026-12-23, `105d018`) Den engelska policysidan sa inte att AI-guidens policy bara finns på svenska, som den gör för de andra svenska.
- [x] Utan fel: `t.mjs` 1186 av 1186 lokalt och live, dörrarnas texter och språkchips mot apparna live. Sipdecks "Över 200 drinkar" är 245 recept, varianter inräknade; kortleken visar 133 kort.

## Kvotbatch 2026-12-23, omgång 5: granskning av dagens ändringar

Hela dagens diff (`95c9a8e` till `da5e15e`) läst med gamla och nya filer bredvid varandra. Skript utanför repot: `%TEMP%/aifabriken-lanes/kvot5-buildapp-se.github.io/` (`t.mjs`, `own.mjs`).

- [x] `[P3]` (rättad 2026-12-23) `check.mjs` märkte inte om en länk ändrades i bara den ena språkfilen, till exempel en ny policylänk på `integritet.html` som glöms i `en/privacy.html`. Nu jämförs alla länkar utom språkvalet. Fyra inlagda fel (policylänk ändrad, policylänk borttagen, sidfotslänk och Tillbaka till fel språk) fångas; policylänken och sidfotslänken släpptes igenom före.
- [ ] `[P3]` Apparnas engelska sidor länkar till de svenska adresserna här, som förut visade engelska för en engelsk webbläsare. `valheim/privacy.html` ska peka på `https://buildapp.se/en/privacy.html` (provat live: hamnar i dag på svenska policyn). Engelska delen av `dinodeck/public/integritet.html` ska peka på `https://buildapp.se/en/`. Görs i de två app-repona. (`ai` klart 2026-12-23, `681f2b1` i det repot: engelska läget länkar till `/en/`, provat live.)
- [ ] `[P3]` Grammats `og.png`, som sedan i dag syns som förhandsbild på dörren, visar adressen `buildapp.se/recept`, som svarar 404. Bilden görs om i grammat-repot.
- [x] Utan fel: live är samma som `main` på alla sju sidor (Cloudflare lägger till e-postskydd och robots-rader), `t.mjs` 1186 av 1186 live, inga konsolfel, ingen avklippt text vid 393 och 1280 px, sidorna fungerar utan JavaScript, ett gammalt sparat `buildapp-lang` stör inget. `links.yml` läst mot lychee-actionens kod: rapportfil och `exit_code` stämmer.

## Kvotbatch 2026-12-23, omgång 4: använd som en besökare

Skript utanför repot: `%TEMP%/aifabriken-lanes/kvot4-buildapp-se.github.io/` (`use.mjs`, `t.mjs`).

- [x] `[P3]` (rättad 2026-12-23, `2384395`) Engelska sidan sa "Swedish only." på fyra av de sex dörrarna till appar som bara finns på svenska, men inte på Grammat och tidslinjen. `check.mjs` fallerar nu när texten och språkchipsen säger olika.
- [x] `[P3]` (2026-12-23, `797130a`) `404.html` har sajtens enda skript och en egen kopia av `om.html`:s CSS, men inget test. `check.mjs` kör nu skriptet (språk efter adress och webbläsare, knappbyte, länken hem) och kontrollerar absoluta sökvägar, `noindex` och CSS. Sju inlagda fel i `404.html` fångas alla.
- [x] Utan fel, lokalt och live: `use.mjs` 216 av 216 (alla sidor och 404 i 18 bredder från 197 till 1920 px, textavstånd enligt WCAG 1.4.12, tryck på varje dörr och tillbaka med pekskärm vid 393 px), `t.mjs` 1186 av 1186.

## Namntavla 2026-12-29

Vald efter jämförelse med andra katalogsidor. Skript utanför repot: `%TEMP%/aifabriken-lanes/forska-buildapp-se.github.io/` (`t.mjs`, `faults.mjs`, `lcp.mjs`).

- [x] `[P2]` (byggd 2026-12-29) Vid 393x852 och 1280x800 syntes bara två av tio appar utan att scrolla. Nu syns alla tio på första skärmen, även vid 360x800, på svenska och engelska. Lokalt: `t.mjs` 146 av 146 (Chromium, Firefox och WebKit, 320 till 1280 px, axe, 200 % text, tangentbord, tryck på varje ruta och tillbaka), CLS 0,0003 med typsnitten fördröjda 1,5 s. LCP vid 393 px med 4x CPU och Slow 4G, median av 7: 2,35 s före och 2,41 s efter, spridningarna överlappar. Sju inlagda fel på tavlan fångas av `check.mjs`.
- [ ] `[P3]` `needs-info` Lättare förhandsbilder genom egna kopior i `assets/`, i stället för punkten om 480 px i app-repona. Inte byggt: det ändrar beslutet att länka bilden direkt från appen, och kopiorna blir gamla utan en ny kontroll i `links.yml`. Patrik väljer.
- [ ] `[P3]` `needs-triage` Egen adress till tidslinjens kortspel, så att rutan kan öppna spelet direkt. Görs i tidslinje-repot.
- [ ] `[P3]` `needs-triage` Förhandsbilder med riktigt innehåll (en drink, ett recept, en händelse) för Sipdeck, Grammat och Tidslinjen, som i dag mest upprepar ikon och namn. Rör beslutet "aldrig en skärmdump" och kräver ändringar i app-repona.
- [ ] `[P3]` `needs-triage` Dörrarna i två kolumner på datorn, för en kortare sida. Ändrar en layout Patrik har finjusterat och hjälper inte mobilen.
- [ ] `[P3]` `needs-triage` En länk som öppnar en slumpvis vald app. Ger lite med tio appar och kräver skript på en sida som inte har något.

## Namntavla 2026-12-29, provad som besökare

Skript utanför repot: `%TEMP%/aifabriken-lanes/forska-prov-buildapp-se.github.io/` (`v.mjs`, `t.mjs`).

- [x] `[P2]` (rättad 2026-12-29) Tidslinjens ruta sa "Res genom historien" / "Travel through history", men appen handlar bara om arbetarrörelsen. Nu "Följ arbetarnas historia" / "Discover labor history". `check.mjs` fallerade före och passerar efter.
- [x] Utan fel: `v.mjs` 176 av 176 live (Chromium och WebKit, 393 och 1280 px, svenska och engelska: varje ruta med tryck eller Enter till rätt adress och tillbaka, omladdning mitt på sidan, gammalt värde i `buildapp-lang`, inga konsolfel), `t.mjs` 146 av 146 lokalt efter rättningen.
- [ ] `[P3]` `/ai/` öppnar på svenska även för en engelsk webbläsare, så rutan "Explore the AI labs" och dörren på `/en/` leder till svensk text tills man trycker på "English". Fanns före tavlan. Görs i ai-repot: följ webbläsarens språk eller ge engelskan en egen adress att länka till.

## Genvägar under dörrarna 2026-12-29

Vald efter jämförelse med andra katalogsidor. Skript utanför repot: `%TEMP%/aifabriken-lanes/forska7-buildapp-se.github.io/` (`v.mjs`, `t.mjs`, `claims.mjs`, `faults.mjs`), alla med ljudet avstängt.

- [x] `[P2]` (byggt 2026-12-29) Dörrarna ledde bara till appens startsida. Nu har åtta av tio en rad "Prova direkt" med 19 länkar sammanlagt till en bestämd sak, på svenska och engelska. Lokal sida mot apparna live: `v.mjs` 384 av 384 (varje länk tryckt vid 393 och 1280 px på båda språken, rätt innehåll, inga skriptfel och tillbaka till samma plats; Chromium, Firefox och WebKit 320 till 1280 px i 100 och 200 % text, axe ljust och mörkt, tangentbordsordning), `t.mjs` 146 av 146 (namntavlan ryms fortfarande på första skärmen, CLS 0,0003). Elva inlagda fel fångas av `check.mjs`. Sidan blev 28 % högre vid 393 px (3 778 till 4 821 px), på engelska 30 % (3 800 till 4 930).
- [x] `[P2]` (rättat 2026-12-29) Sju dörrtexter nämnde inte det som byggts i apparna 28 och 29 december: Flaskor, AI, tidslinjen, ./terminal, Dinodeck, Bulk och Beefcake. Varje nytt påstående kontrollerat mot appen live (`claims.mjs`); Beefcakes rad om 12 veckor bara i den publicerade koden, eftersom den kräver tidigare pass.
- [ ] `[P3]` `needs-triage` Egna adresser åt tidslinjens tre aktiviteter (samma sak som punkten om kortspelet ovan, men även kurvan och arbetsåret), ./terminals tävling mot Claude och Valheims delar, så att även de kan få genvägar. Görs i de tre app-repona.
- [ ] `[P3]` `needs-triage` Dinodecks ruta på namntavlan: "Måla en triceratops" i stället för "Vinn en dinosaurie". Ger något att göra snabbare. Smakfråga, Patrik väljer.
- Två andra idéer från samma jämförelse finns redan ovan: förhandsbilder med riktigt innehåll (`## Namntavla 2026-12-29`) och lättare förhandsbilder.

## Genvägar 2026-12-29, provade som besökare

Skript utanför repot: `%TEMP%/aifabriken-lanes/forska7-prov-buildapp-se.github.io/` (`use.mjs`, `m3.mjs`, `land.mjs`, `v.mjs`, `t.mjs`), headless och utan ljud. Alla 19 genvägar öppnade live som ny besökare i Chromium och WebKit, 393 och 1280 px, med tryck eller Enter och omladdning, och första skärmen granskad.

- [x] `[P2]` (rättad 2026-12-29) Flaskors två "Prova direkt" öppnade inloggningen, inte saken; det tidigare testet tryckte själv på "Prova utan konto" först. Raden är borttagen, dörren är kvar.
- [x] `[P2]` (rättad 2026-12-29) "Se inköpslistan" öppnade Bulks ingredienser, med listan 4 491 px ned vid 393 px. Länken rullar nu till listan i Chromium, WebKit och Firefox (385 till 398 px från toppen).
- [x] `[P2]` (rättad 2026-12-29) På `/en/` ledde AI-dörrens tre genvägar till text som bara finns på svenska, även med appen på engelska. Etiketten säger nu "Try it now (in Swedish)".
- [x] `check.mjs` fallerade på alla tre felen före och passerar efter. Lokalt `v.mjs` 356 av 356 och `t.mjs` 146 av 146.
- [ ] `[P3]` `needs-triage` En adress i Flaskor som öppnar gästläget direkt, så att raden kan komma tillbaka. Görs i flaskor-repot.
- [ ] `[P3]` `needs-triage` `/ai/#benchmarks` hamnar ibland i fel avsnitt och blir kvar där: 1 av 32 öppningar en i taget, 7 av 32 med flera sidor öppna samtidigt (Chromium och WebKit, inte Firefox). `#start` och `#koll` hamnade rätt eller nära. Trolig orsak är att avsnitten ovanför växer när de laddas. Görs i ai-repot.

## Skyltfönster 2026-12-30

Valt efter jämförelse med andra katalogsidor. Skript utanför repot: `%TEMP%/aifabriken-lanes/forska11-buildapp-se.github.io/` (`p.mjs`, `t.mjs`, `faults.mjs`, `lcp.mjs`), headless och utan ljud.

- [x] `[P2]` (byggt 2026-12-30) Sidan visade ingen bild ur apparna förrän man scrollade till dörrarna, och där mest logotyper. Nu ligger fyra bilder under namntavlan (margarita, Tyrannosaurus rex, nötkreaturet i köttguiden, storstrejken 1909) som öppnar just den saken, på svenska och engelska. Lokal sida mot apparna live: `p.mjs` 231 av 231 (320 till 1280 px, 100 och 200 % text i Chromium, Firefox och WebKit; axe ljust och mörkt; varje ruta med tryck och Enter till rätt innehåll utan inloggning och tillbaka till samma plats; samma mått med bilderna blockerade), `t.mjs` 146 av 146 (namntavlan ryms fortfarande på första skärmen, CLS högst 0,0016 med typsnitten fördröjda 1,5 s). Första bildraden syns hel vid 393x852 och alla fyra vid 1280x800. Tretton inlagda fel fångas av `check.mjs`.
- Kostnad, 393 px med 4x CPU och Slow 4G, median av 7: LCP 0,47 till 2,76 s och 372 till 538 KB. Största elementet är nu en bild i stället för text; texten syns lika snabbt (0,47 och 0,45 s). `fetchpriority="low"` på bilderna gav inget, `high` eller direkt laddning på första raden 0,1 s, så inget av det lades in. Tidslinjens foto tas i appens kortstorlek (56 KB i stället för 105).
- [ ] `[P3]` `needs-triage` Mindre varianter (cirka 480 px) av Tyrannosaurus rex (63 KB) och nötkreaturet (67 KB), som skulle korta LCP. Görs i dinodeck- och grammat-repona.
- [x] `[P3]` (byggt 2026-12-30, se `## Sökfält 2026-12-30`) Ett sökfält över alla appar ("mojito", "storstrejken").
- [x] `[P3]` (byggt 2026-12-30, se `## Dagens fyra 2026-12-30`) Dagens drink, dinosaurie och händelse i skyltfönstret, som skäl att komma tillbaka.
- [ ] `[P3]` `needs-triage` Filter på dörrarna: utan konto, för barn, på engelska. Ger lite med tio appar på en skärm.
- En fjärde idé, förhandsbilder med riktigt innehåll, står redan under `## Namntavla 2026-12-29`.

## Skyltfönster 2026-12-30, provat som besökare

Mot buildapp.se i Chromium och WebKit, headless och utan ljud. Skript utanför repot: `%TEMP%/aifabriken-lanes/forska11-prov-buildapp-se.github.io/` (`see.mjs`, `hard.mjs`, `blocked.mjs`, `faults.mjs`).

- [x] `[P3]` (rättad 2026-12-30) En bild som inte laddade visade webbläsarens felikon i rutan. Nu döljs den, rutan behåller sin höjd och går att trycka på. `blocked.mjs` 24 av 32 före, 32 av 32 efter; `check.mjs` fallerade före och passerar efter.
- [x] Höll: varje ruta öppnar rätt sak (393 px med tryck, 1280 px med fokus och Enter, sv och en), även efter omladdning och för den som redan använt appen, och Tillbaka går till startsidan. Ingen sidledsscroll vid 320 till 1280 px och 100 och 200 % text, axe 0 fel ljust och mörkt i Chromium. Hela diffen läst: inget som inte hör till skyltfönstret.
- Köttbildens ruta visar djuret utan styckningslinjer: Grammat ritar linjerna i sidan, bildfilen har dem inte.

## Sökfält 2026-12-30

Valt efter jämförelse med andra katalogsidor och startsidor med sök. Skript utanför repot: `%TEMP%/aifabriken-lanes/forska14-buildapp-se.github.io/` (`k.mjs`, `t.mjs`, `faults.mjs`), headless och utan ljud.

- [x] `[P2]` (byggt 2026-12-30) De 1 418 drinkarna, köttbitarna, recepten, händelserna, dinosaurierna och övningarna inne i apparna gick inte att hitta från startsidan. Nu öppnar ett sökfält överst på namntavlan rätt sak direkt, på svenska och engelska. Lokal sida mot apparna live: `k.mjs` 744 av 744 (en fråga per sorts sak med tryck vid 393 px och Enter vid 1280 px till rätt innehåll utan inloggning, och Tillbaka med träffarna kvar; 320 till 1280 px i 100 och 200 % text i Chromium, Firefox och WebKit; axe ljust och mörkt med listan öppen; pilar, Escape och Tabb; långsam och trasig hämtning; JavaScript av). `t.mjs` 146 av 146: namntavlan ryms fortfarande på första skärmen (slutar 60 px längre ned), CLS högst 0,0006 med typsnitten fördröjda. Tjugo inlagda fel i `check.mjs` och `sok.mjs` fångas.
- `assets/sok.json` är 93 KB (25 KB komprimerad) och hämtas inte förrän fältet används.
- [ ] `[P3]` `needs-info` Kör `node sok.mjs --check` varje vecka i `links.yml` och öppna ärende när filen är gammal. Inte byggt: ändringar i GitHub-jobben låg utanför uppdraget. Tills dess hittar sökningen inte det som läggs till i apparna efter 2026-12-30. Patrik väljer.
- [x] `[P3]` (täckt 2026-12-30 av knappen "Visa fyra andra", se `## Dagens fyra 2026-12-30`) Knappen "Överraska mig" som öppnar en slumpvis drink, dinosaurie eller händelse ur `assets/sok.json`.
- [ ] `[P3]` `needs-triage` Kortare dörrar på mobilen, med beskrivningen hopfälld. Hör ihop med punkten om två kolumner under `## Namntavla 2026-12-29` och ändrar en layout Patrik har finjusterat.
- De två andra idéerna från jämförelsen finns redan ovan: dagens drink, dinosaurie och händelse (`## Skyltfönster 2026-12-30`) och förhandsbilder med riktigt innehåll (`## Namntavla 2026-12-29`).

## Sökfält 2026-12-30, provat som besökare

Mot buildapp.se i Chromium och WebKit, headless och utan ljud. Skript utanför repot: `%TEMP%/aifabriken-lanes/forska14-prov-buildapp-se.github.io/` (`u.mjs`, `q.mjs`, `k.mjs`, `t.mjs`).

- [x] `[P2]` (rättad 2026-12-30) Vanliga frågor gav "Inget om": "trex", "drinkar", "margaritta", "saltsjöbaden", och "lax i ugn", "entrecote sous vide" och "mojito drink" fast orden står i träffens egen rad. Alla sju ger nu rätt sak först ("drinkar" ger Sipdeck). `check.mjs` fallerade före och passerar efter.
- [x] `[P3]` (rättad 2026-12-30) Rensakrysset i fältet ritades i bitar i WebKit, som lägger en egen mask på knappen. Nu ett helt kryss. Riktig iPhone inte testad.
- [x] Höll: mojito, entrecôte, storstrejken, T. rex och bänkpress öppnar rätt sak (393 px med tryck, 1280 px med pil och Enter, sv och en, båda motorerna), även efter omladdning i appen, och Tillbaka går till startsidan. HTML, specialtecken och 60 tecken i fältet gör inget sönder, omladdning mitt i en sökning ger ett tomt fält, ett gammalt värde i `buildapp-lang` stör inget. Lokalt efter rättningen: `u.mjs` 192 av 192 (56 fel före), `k.mjs` 744 av 744, `t.mjs` 146 av 146. Hela diffen läst: inget som inte hör till sökfältet.
- [ ] `[P3]` Beefcakes övningssidor svarar 404 fast sidan visas rätt (appens reservsida på GitHub Pages; 20 av 20 provade). Besökaren märker inget, men Google indexerar dem inte och en länkkontroll skulle larma. Görs i beefcake-repot.

## Dagens fyra 2026-12-30

Valt efter jämförelse med andra startsidor och samlingar. Skript utanför repot: `%TEMP%/aifabriken-lanes/forska17-buildapp-se.github.io/` (`v.mjs`, `p.mjs`, `t.mjs`, `pool.mjs`, `faults.mjs`, `lcp3.mjs`), headless och utan ljud.

- [x] `[P2]` (byggt 2026-12-30) Skyltfönstret visade samma margarita, T. rex, nötkreatur och storstrejk vid varje besök. Nu visar det fyra nya saker varje dag, och knappen "Visa fyra andra" byter alla fyra på plats, på svenska och engelska. Lokal sida mot apparna live: `v.mjs` 389 av 389 (Chromium, Firefox och WebKit: datum strax före och efter midnatt svensk tid, sommartid, samma fyra på båda språken, 20 tryck med pekskärm och med Enter och mellanslag utan att sidan rullar eller fokus flyttas, bara dagens bilder hämtas, trasig bild, snabba tryck på långsamt nät, Tillbaka, JavaScript av), `p.mjs` 1233 av 1233 (320 till 1280 px i 100 och 200 % text, axe ljust och mörkt), `t.mjs` 146 av 146 (namntavlan ryms fortfarande på första skärmen, CLS högst 0,0008 med typsnitten fördröjda). `pool.mjs` 32 av 32: varje sak öppnad live som ny besökare, rätt innehåll, ingen inloggning, bildkällan på alla sju händelser. 19 inlagda fel fångas av `check.mjs`.
- Kostnad, 393 px med 4x CPU och Slow 4G, median av 7: LCP 2,79 s före. Med samma fyra bilder 2,78 s, dagen den byggdes 3,08 s (Triceratops, 113 KB) och den tyngsta dagen 3,40 s (Stegosaurus, 97 KB, 309 KB bilder mot 208). Texten syns lika snabbt.
- [ ] `[P3]` `needs-triage` Lättare bilder av Triceratops (113 KB) och Stegosaurus (97 KB), i samma jobb som punkten om mindre varianter under `## Skyltfönster 2026-12-30`. Görs i dinodeck-repot.
- [ ] `[P3]` `needs-triage` "Den här dagen" ur tidslinjen: vad som hände på dagens datum. Tidslinjen har bara årtal för sina 77 händelser, så datumen måste först tas fram med källa.
- Tre andra idéer från jämförelsen finns redan ovan: förhandsbilder med riktigt innehåll (`## Namntavla 2026-12-29`), kortare dörrar på mobilen (`## Sökfält 2026-12-30`) och filter på dörrarna (`## Skyltfönster 2026-12-30`). En knapp som hoppar direkt till en slumpvis sak valdes bort: besökaren ser inte vad som kommer och måste gå tillbaka för att prova igen.

## Dagens fyra 2026-12-30, provat som besökare

Mot buildapp.se, sedan den rättade sidan lokalt mot apparna live, headless och utan ljud. Skript utanför repot: `%TEMP%/aifabriken-lanes/forska17-prov-buildapp-se.github.io/` (`u.mjs`, `v.mjs`).

- [x] `[P2]` (rättad 2026-12-30) Bläddrade man fram en sak, öppnade den och gick Tillbaka, stod dagens fyra där igen när webbläsaren byggde sidan på nytt i stället för att ha den sparad i minnet. Omladdning gjorde samma sak. Nu står rutan kvar, och nästa dag kommer ändå nya bilder. `check.mjs` fallerade före och passerar efter; `u.mjs` 396 av 396 (Chromium, WebKit och Firefox, 393 och 1280 px, sv och en), `v.mjs` 389 av 389.
- [x] Höll: rutorna öppnar rätt sak med tryck och Enter, även efter omladdning i appen, 14 tryck ändrar varken höjd eller ger sidledsscroll, gamla eller trasiga värden i `localStorage` stör inget, inga skriptfel. Hela diffen `a9b4a3f..b315534` läst: inget som inte hör till skyltfönstret.
- Köttguiden har bara fyra djur, så den rutan börjar om efter fyra dagar eller tryck.
