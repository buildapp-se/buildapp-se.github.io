// Kör: node check.mjs. Varje sida finns i två filer (svenska och engelska); här fångas det som bara ändrats i den ena.
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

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
// En app som bara finns på svenska ska säga det i ord på den engelska sidan, inte bara med chipet SV.
for (const d of all(read('en/index.html'), /(<a class="door.*?<\/a>)/gs)) assert.equal(d.includes('Swedish only.'), !d.includes('<span>EN</span>'), `en/index.html: "Swedish only." och språkchips säger olika: ${all(d, /href="([^"]+)"/g)[0]}`)
// Flaskor är noindex i sin egen index.html. En noindex-sida i sitemapen blir ett fel i Search Console.
const noindex = [`${site}/flaskor/`]
for (const href of doors('index.html').map(d => d[2].slice(6, -1))) assert.equal(sitemap.includes(`<loc>${href}</loc>`), !noindex.includes(href), `sitemap.xml: ${href} ska ${noindex.includes(href) ? 'inte ' : ''}finnas med`)
assert.equal(all(sitemap, /(<lastmod>\d{4}-\d\d-\d\d<)/g).length, all(sitemap, /(<url>)/g).length, 'sitemap.xml: en adress saknar lastmod')
console.log(`pass: ${pairs.length} sidpar, ${doors('index.html').length} dörrar`)
