// Kör: node check.mjs. Varje sida finns i två filer (svenska och engelska); här fångas det som bara ändrats i den ena.
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'

const read = f => readFileSync(new URL(f, import.meta.url), 'utf8').replace(/\r\n/g, '\n')
const all = (s, re) => [...s.matchAll(re)].map(m => m[1])
const site = 'https://buildapp.se'
const sitemap = read('sitemap.xml')
const pairs = [
  ['index.html', '/', 'en/index.html', '/en/'],
  ['om.html', '/om.html', 'en/about.html', '/en/about.html'],
  ['integritet.html', '/integritet.html', 'en/privacy.html', '/en/privacy.html'],
]

// Sidans länkar utom språkvalet, med svenska sidor bytta mot sin engelska tvilling. Ämnesraden i mejllänken är översatt.
const twin = Object.fromEntries(pairs.map(([, svUrl, , enUrl]) => [svUrl, enUrl]))
const links = html => all(html.replace(/<nav.*?<\/nav>/gs, ''), /<a [^>]*href="([^"?]+)/g)

for (const [svFile, svUrl, enFile, enUrl] of pairs) {
  const sv = read(svFile), en = read(enFile)
  assert.equal(all(en, /<style>(.*?)<\/style>/gs).join(), all(sv, /<style>(.*?)<\/style>/gs).join(), `${enFile}: annan CSS än ${svFile}`)
  assert.deepEqual(links(en), links(sv).map(u => twin[u] ?? u), `${enFile}: andra länkar än ${svFile}`)
  for (const [file, html, lang, url] of [[svFile, sv, 'sv', svUrl], [enFile, en, 'en', enUrl]]) {
    assert.deepEqual(all(html, /<html lang="(\w+)"/g), [lang], `${file}: html lang`)
    assert.deepEqual(all(html, /rel="canonical" href="([^"]+)"/g), [site + url], `${file}: canonical`)
    assert.deepEqual(all(html, /(hreflang="[^"]+" href="[^"]+")>/g), [['sv', svUrl], ['en', enUrl], ['x-default', enUrl]].map(([l, u]) => `hreflang="${l}" href="${site}${u}"`), `${file}: hreflang`)
    assert.ok(html.includes(`<a href="${url}" hreflang="${lang}" lang="${lang}" class="active" aria-current="page">`), `${file}: språkvalet`)
    assert.ok(sitemap.includes(`<loc>${site}${url}</loc>`), `sitemap.xml saknar ${url}`)
  }
}

// Allt i en dörr utom texten: ordning, adress, accentfärg, ikon, förhandsbild, språkchips och "Under arbete".
const doors = f => all(read(f), /(<a class="door.*?<\/a>)/gs).map(d => all(d, /((?:class|style|href|src|loading)="[^"]*"|<span>(?:SV|EN)<\/span>)/g))
assert.ok(doors('index.html').length > 0, 'index.html: inga dörrar hittade')
assert.deepEqual(doors('en/index.html'), doors('index.html'), 'dörrarna skiljer sig mellan index.html och en/index.html')
// Namntavlan överst: en ruta per dörr, i dörrarnas ordning, med samma accent och ikon, i rätt lista. Chip bara när appen saknar sidans språk.
const one = (s, re) => all(s, re)[0]
for (const [file, lang] of [['index.html', 'SV'], ['en/index.html', 'EN']]) {
  const html = read(file)
  const want = all(html, /(<a class="door.*?<\/a>)/gs).map(d => {
    const langs = all(d, /<span>(SV|EN)<\/span>/g)
    return [one(d, /href="([^"]+)"/g), one(d, /--accent:(#\w+)/g), one(d, /<img src="([^"]+)"/g), d.startsWith('<a class="door wip"'), langs.includes(lang) ? [] : langs]
  })
  const got = all(html, /<nav class="wrap board"(.*?)<\/nav>/gs).flatMap(b => all(b, /(<ul.*?<\/ul>)/gs)).flatMap(ul => all(ul, /(<a class="tile".*?<\/a>)/gs).map(t =>
    [one(t, /href="([^"#]+)/g), one(t, /--accent:(#\w+)/g), one(t, /<img src="([^"]+)"/g), ul.startsWith('<ul aria-labelledby="board-wip">'), all(t, /<span>(SV|EN)<\/span>/g)]))
  assert.deepEqual(got, want, `${file}: namntavlan stämmer inte med dörrarna`)
}
const tiles = f => all(read(f), /<a class="tile"[^>]*href="([^"]+)"/g)
assert.deepEqual(tiles('en/index.html'), tiles('index.html'), 'namntavlans adresser skiljer sig mellan språken')
// Genvägarna: raden står direkt efter dörren den hör till, har dörrens accent och 1 till 3 olika länkar djupare in i samma app.
for (const [file, label] of [['index.html', 'Prova direkt'], ['en/index.html', 'Try it now']]) {
  const html = read(file)
  const rows = [...html.matchAll(/(<a class="door(?:(?!<\/a>).)*<\/a>)\n  <div class="door-try" style="--accent:(#\w+)">(.*?)\n  <\/div>/gs)]
  assert.ok(rows.length > 0 && rows.length === all(html, /(class="door-try")/g).length, `${file}: en genvägsrad står inte direkt efter en dörr`)
  for (const [, door, accent, row] of rows) {
    const home = one(door, /href="([^"]+)"/g), hrefs = all(row, /<a href="([^"]+)">[^<]+<\/a>/g), id = `try-${home.split('/').at(-2)}`
    // Guiderna i /ai finns bara på svenska, även i appens engelska läge.
    const text = label + (file === 'en/index.html' && id === 'try-ai' ? ' (in Swedish)' : '')
    assert.ok(hrefs.length >= 1 && hrefs.length <= 3 && hrefs.length === all(row, /(<a )/g).length, `${file}: ${home} ska ha 1 till 3 genvägar`)
    assert.deepEqual(hrefs.filter(h => !h.startsWith(home) || h === home), [], `${file}: genväg som inte går djupare in i ${home}`)
    assert.equal(new Set(hrefs).size, hrefs.length, `${file}: samma genväg två gånger under ${home}`)
    assert.equal(accent, one(door, /--accent:(#\w+)/g), `${file}: genvägarnas accent under ${home}`)
    assert.ok(row.includes(`<p class="door-try-label" id="${id}">${text}</p>`) && row.includes(`<ul aria-labelledby="${id}">`), `${file}: genvägarnas etikett under ${home}`)
  }
  // Provat som ny besökare 2026-12-29: Flaskor möter med inloggning, och Bulks inköpslista ligger fem skärmar ned på sin sida.
  assert.ok(!html.includes('id="try-flaskor"'), `${file}: Flaskors genvägar öppnar inloggningen, inte saken`)
  assert.ok(html.includes('bulk/ingredienser/#:~:text=Ink%C3%B6pslista"'), `${file}: genvägen till inköpslistan öppnar inte listan`)
}
// Skyltfönstret: fyra bilder ur fyra olika appar mellan namntavlan och första dörren, var och en med sin dörrs accent och en adress djupare in i samma app.
const windows = [['index.html', 'SV', 'under arbete'], ['en/index.html', 'EN', 'work in progress']].map(([file, lang, wip]) => {
  const html = read(file), found = all(html, /(<section class="wrap window".*?<\/section>)/gs)
  assert.ok(found.length === 1 && html.includes(`  </nav>\n\n  ${found[0]}\n\n  <a class="door"`), `${file}: skyltfönstret ska stå en gång, mellan namntavlan och första dörren`)
  const panes = all(found[0], /(<a class="pane".*?<\/a>)/gs).map(p => [one(p, /href="([^"]+)"/g), one(p, /<img[^>]* src="([^"]+)"/g), p])
  assert.ok(panes.length === 4 && all(found[0], /(<a )/g).length === 4, `${file}: skyltfönstret ska ha fyra rutor`)
  const homes = panes.map(([href, src, p]) => {
    const door = all(html, /(<a class="door.*?<\/a>)/gs).find(d => href.startsWith(one(d, /href="([^"]+)"/g)))
    assert.ok(door, `${file}: ${href} hör inte till någon dörr`)
    const home = one(door, /href="([^"]+)"/g), langs = all(door, /<span>(SV|EN)<\/span>/g)
    assert.ok(href !== home && src.startsWith(home), `${file}: ${href} ska gå djupare än dörren och ha en bild ur samma app`)
    assert.equal(one(p, /--accent:(#\w+)/g), one(door, /--accent:(#\w+)/g), `${file}: accenten på ${href}`)
    assert.deepEqual(all(p, /<span>(SV|EN)<\/span>/g), langs.includes(lang) ? [] : langs, `${file}: språkchipet på ${href}`)
    assert.ok(p.includes(` onerror="this.style.visibility='hidden'"`), `${file}: bilden på ${href} visar webbläsarens felikon när den inte laddar`)
    assert.equal(p.includes(wip), door.startsWith('<a class="door wip"'), `${file}: "${wip}" på ${href}`)
    return home
  })
  assert.equal(new Set(homes).size, 4, `${file}: samma app två gånger i skyltfönstret`)
  return panes.map(p => p.slice(0, 2))
})
assert.deepEqual(windows[1], windows[0], 'skyltfönstrets adresser eller bilder skiljer sig mellan språken')
// Sökfältet: en gång per sida, överst på namntavlan, dolt tills skriptet direkt efter visar det. Samma skript på båda sidorna.
const sok = JSON.parse(read('assets/sok.json'))
const scripts = ['index.html', 'en/index.html'].map(f => {
  const html = read(f), board = one(html, /<nav class="wrap board"(.*?)<\/nav>/gs)
  assert.ok(all(html, /(class="search")/g).length === 1 && /<\/h2>\n    <div class="search" role="search" hidden>(?:(?!<ul>\n).)*\n    <\/div>\n  <script>.*?<\/script>\n    <ul>/s.test(board), `${f}: sökfältet ska stå en gång, dolt, mellan namntavlans rubrik och rutorna, med skriptet direkt efter`)
  assert.ok(!/innerHTML|insertAdjacentHTML|document\.write|localStorage|sessionStorage/.test(html), `${f}: sökningen får varken skriva HTML ur text eller spara något`)
  return all(html, /<script>(.*?)<\/script>/gs).join()
})
assert.equal(scripts[1], scripts[0], 'sökfältets skript skiljer sig mellan index.html och en/index.html')
const addresses = sok.flatMap(g => g.items.map(([id]) => g.app + g.to + id))
assert.equal(new Set(addresses).size, addresses.length, 'assets/sok.json: samma adress två gånger')
for (const g of sok) assert.ok(g.items.length && g.sv && g.en && g.items.every(([id, name]) => id && name) && doors('index.html').some(d => d.includes(`href="${g.app}"`)), `assets/sok.json: gruppen ${g.app}${g.to} är tom, trasig eller hör inte till någon dörr`)
// Skriptets sökning körd mot riktiga index, med en sida som inte gör något.
const stub = new Proxy(() => stub, { get: (_, k) => k === Symbol.toPrimitive ? () => '' : stub, set: () => true })
const search = vm.createContext({ document: stub, addEventListener() {}, fetch() { assert.fail('sökfältet hämtar något innan det används') } })
vm.runInContext(`${scripts[0]}\nObject.assign(globalThis, { find, unpack })`, search)
const names = search.unpack(sok)
const hits = q => search.find(q, names).map(h => h.app.split('/').at(-2) + '/' + h.to)
for (const [q, want] of [
  ['mojito', 'sipdeck/#/drink/mojito'], ['kottfarssas', 'grammat/#/recept/kottfarssas'], ['KÖTTFÄRSSÅS', 'grammat/#/recept/kottfarssas'], ['storstrejken', 'tidslinje/h/1909-storstrejk/'],
  ['strejken 1909', 'tidslinje/h/1909-storstrejk/'], ['ribeye', 'grammat/#/guide/kottbitar/not/not-entrecote'], ['T. rex', 'dinodeck/#/dino/tyrannosaurus-rex'], ['bees knees', 'sipdeck/#/drink/bees-knees'], ['mojitos', 'sipdeck/#/drink/mojito'],
  ['trex', 'dinodeck/#/dino/tyrannosaurus-rex'], ['margaritta', 'sipdeck/#/drink/margarita'], ['saltsjöbaden', 'tidslinje/h/1938-saltsjobad/'], ['mojito drink', 'sipdeck/#/drink/mojito'],
  ['lax i ugn', 'grammat/#/guide/ugn/fisk-lax'], ['ribeye sous vide', 'grammat/#/guide/sousvide/not-entrecote'], ['salmon in the oven', 'grammat/#/guide/ugn/fisk-lax'],
]) assert.equal(hits(q)[0], want, `sökningen: "${q}" ger fel första träff`)
assert.ok(hits('bänkpress')[0]?.startsWith('beefcake/ovningar/'), 'sökningen: "bänkpress" ger ingen övning')
assert.deepEqual([...hits('zzzz'), ...hits('m'), ...hits('?!')], [], 'sökningen: träffar på något som inte finns')
assert.deepEqual([...search.find('ab', [1, 2, 3, 4, 5].map(to => ({ app: 'a', to, names: ['ab'] })).concat({ app: 'b', to: 6, names: ['ab'] })).map(h => h.to)], [1, 2, 3, 6, 4, 5], 'sökningen: en app tränger ut de andra')
for (const q of ['mojito', 'lax', 'strejk', 'salmon']) assert.ok(hits(q).length, `sökningen: förslaget "${q}" ger inget`)
// Orden i raden under namnet hjälper till, men räcker inte själva: annars ger "vin" alla djur man kan vinna.
for (const q of ['utmaning', 'oven', 'köttbit']) assert.equal(hits(q).length, 0, `sökningen: "${q}" träffar på raden under namnet`)
assert.match(read('index.html'), /search-cancel-button\{[^}]*mask:none/, 'sökfältet: WebKits egen mask klipper sönder rensakrysset')
assert.equal(hits('T. rex').length, 1, 'sökningen: "T. rex" ger annat än dinosaurien')
// Tidslinjen handlar bara om arbetarrörelsen. Rutan får inte lova historia i allmänhet.
for (const [file, topic] of [['index.html', /arbetar/i], ['en/index.html', /labor/i]]) assert.match(one(read(file), /<a class="tile"[^>]*tidslinje\/".*?<span class="tile-do">([^<]+)/g), topic, `${file}: tidslinjens ruta säger inte att den handlar om arbetarrörelsen`)
// En app som bara finns på svenska ska säga det i ord på den engelska sidan, inte bara med chipet SV.
for (const d of all(read('en/index.html'), /(<a class="door.*?<\/a>)/gs)) assert.equal(d.includes('Swedish only.'), !d.includes('<span>EN</span>'), `en/index.html: "Swedish only." och språkchips säger olika: ${all(d, /href="([^"]+)"/g)[0]}`)
// Flaskor är noindex i sin egen index.html. En noindex-sida i sitemapen blir ett fel i Search Console.
const noindex = [`${site}/flaskor/`]
for (const href of doors('index.html').map(d => d[2].slice(6, -1))) assert.equal(sitemap.includes(`<loc>${href}</loc>`), !noindex.includes(href), `sitemap.xml: ${href} ska ${noindex.includes(href) ? 'inte ' : ''}finnas med`)
assert.equal(all(sitemap, /(<lastmod>\d{4}-\d\d-\d\d<)/g).length, all(sitemap, /(<url>)/g).length, 'sitemap.xml: en adress saknar lastmod')

// 404.html visas på alla djup, väljer språk med ett eget skript och har en egen kopia av om.html:s skal.
const nf = read('404.html')
const css = html => all(html, /<style>(.*?)<\/style>/gs).join('').replace(/^.*(?:\.lang-toggle|Pillens).*\n/gm, '')
assert.ok(css(nf) === css(read('om.html')), '404.html: annan CSS än om.html (språkvalet undantaget)')
assert.deepEqual(all(nf, /(?:href|src)="([^"]+)"/g).filter(u => !u.startsWith('/')), [], '404.html: relativ sökväg')
assert.ok(nf.includes('<meta name="robots" content="noindex">'), '404.html: noindex saknas')
const el = (attr, extra) => ({ getAttribute: k => attr[k], setAttribute() {}, classList: { toggle() {} }, ...extra })
for (const [pathname, language, want] of [['/sipdek', 'sv-SE', 'sv'], ['/sipdek', 'en-US', 'en'], ['/sipdek', 'de-DE', 'en'], ['/en/nope', 'sv-SE', 'en']]) {
  const docs = ['sv', 'en'].map(l => el({ 'data-doc': l })), home = {}, title = el({ 'data-sv': 'sv', 'data-en': 'en' }), root = {}
  let click
  const found = { '.lang-toggle button': ['sv', 'en'].map(lang => el({}, { dataset: { lang } })), '[data-doc]': docs, '[data-sv]': [title], '[data-home]': [home] }
  const document = { documentElement: root, querySelectorAll: s => found[s], querySelector: () => ({ addEventListener: (_, f) => { click = f } }) }
  const shows = l => assert.deepEqual([root.lang, docs.find(d => !d.hidden).getAttribute('data-doc'), docs.filter(d => d.hidden).length, title.textContent, home.href], [l, l, 1, l, l === 'sv' ? '/' : '/en/'], `404.html: fel språk på ${pathname} för ${language}`)
  vm.runInNewContext(all(nf, /<script>(.*?)<\/script>/gs)[0], { document, location: { pathname }, navigator: { language } })
  shows(want)
  const other = want === 'sv' ? 'en' : 'sv'
  click({ target: { closest: () => ({ dataset: { lang: other } }) } })
  shows(other)
}
console.log(`pass: ${pairs.length} sidpar, ${doors('index.html').length} dörrar`)
