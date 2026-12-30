// Kör: node sok.mjs. Bygger assets/sok.json, namnen som sökfältet på startsidan hittar inne i apparna.
// node sok.mjs --check skriver inget: den jämför filen med apparna och slutar med 1 när de skiljer sig.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const live = 'https://buildapp.se/', repo = 'https://raw.githubusercontent.com/buildapp-se/'
const file = new URL('assets/sok.json', import.meta.url)
const get = async url => {
  const r = await fetch(url, { signal: AbortSignal.timeout(30000) })
  assert.ok(r.ok, `${url} svarade ${r.status}`)
  return r
}
const json = async url => (await get(url)).json()
// Läses som text, aldrig som kod.
const dinos = async url => {
  const ts = await (await get(url)).text()
  const found = [...ts.matchAll(/^ {4}id: '([^']+)',\r?\n {4}name: '([^']+)',(?:(?!^ {4}id: )[\s\S])*?^ {4}starter: (true|false),/gm)]
  assert.equal(found.length, ts.match(/^ {4}id: /gm)?.length, `${url}: alla djur gick inte att läsa`)
  return found.map(([, id, name, starter]) => ({ id, name, starter: starter === 'true' }))
}

const [sipdeck, guide, recipes, events, exercises, ...animals] = await Promise.all([
  json(live + 'sipdeck/drinks.json'), json(live + 'grammat/guide.json'), json(live + 'grammat/starter.json'),
  json(repo + 'tidslinje/main/src/data/events.json'), json(repo + 'beefcake/master/src/data/exerciseDb.json'),
  dinos(repo + 'dinodeck/main/src/dinos.ts'), dinos(repo + 'dinodeck/main/src/dinos-won.ts'),
])
const named = d => [d.id, d.name]
const dino = d => [d.id, d.name, '', '', alias[d.id]]
const both = d => [d.id, d.sv, d.en]
// Det folk kallar händelsen eller djuret när titeln säger något annat.
const alias = { '1909-storstrejk': 'Storstrejken', 'tyrannosaurus-rex': 'Trex' }

// En grupp per sorts sak: appens adress som på dörren, resten av adressen före id:t, och raden under namnet.
// En sak är [id, namn, engelskt namn, egen rad i stället för gruppens, extra sökord]; tomma i slutet utelämnas.
const groups = [
  { app: 'sipdeck/', to: '#/drink/', sv: 'drink', en: 'drink', items: sipdeck.drinks.map(named) },
  { app: 'grammat/', to: '#/guide/kottbitar/', sv: 'köttbit', en: 'cut of meat', items: guide.cuts.animals.flatMap(a => a.regions.map(r => [`${a.id}/${r.id}`, r.sv, r.en])) },
  { app: 'grammat/', to: '#/guide/sousvide/', sv: 'sous vide', en: 'sous vide', items: guide.sousvide.map(both) },
  { app: 'grammat/', to: '#/guide/ugn/', sv: 'i ugn', en: 'in the oven', items: guide.ugn.map(both) },
  // Bara appens egna recept. De delade i dess Worker är användarnas och kostar kvot.
  { app: 'grammat/', to: '#/recept/', sv: 'recept', en: 'recipe', lang: 'sv', items: recipes.map(r => [r.id, r.title]) },
  { app: 'tidslinje/', to: 'h/', sv: 'händelse', en: 'event', lang: 'sv', items: events.map(e => [`${e.id}/`, e.title, '', String(e.year), alias[e.id]]) },
  { app: 'dinodeck/', to: '#/dino/', sv: 'under arbete', en: 'work in progress', items: animals.flat().filter(d => d.starter).map(dino) },
  { app: 'dinodeck/', to: '#/dino/', sv: 'vinn i en utmaning', en: 'win it in a challenge', items: animals.flat().filter(d => !d.starter).map(dino) },
  { app: 'beefcake/', to: 'ovningar/', sv: 'under arbete', en: 'work in progress', items: exercises.map(x => [x.id, x.name, x.nameEn]) },
].map(g => ({ ...g, app: live + g.app, items: g.items.map(([id, name, en, ...rest]) => {
  assert.ok(/^[\w-]+(\/[\w-]*)?$/.test(id) && typeof name === 'string' && name.trim(), `${g.app}${g.to}: trasigt id eller namn: ${JSON.stringify([id, name])}`)
  const item = [id, name, en === name ? '' : en, ...rest]
  while (!item.at(-1)) item.pop()
  return item
}) }))
for (const g of groups) assert.ok(g.items.length, `${g.app}${g.to}: inga namn`)
for (const id of Object.keys(alias)) assert.ok([...events, ...animals.flat()].some(e => e.id === id), `alias för ${id}, som inte finns`)

const text = `[\n${groups.map(g => JSON.stringify(g)).join(',\n')}\n]\n`
if (process.argv.includes('--check')) {
  const old = readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  const rows = list => list.flatMap(g => g.items.map(i => JSON.stringify([g.app, g.to, g.sv, g.en, g.lang, i])))
  const before = rows(JSON.parse(old)), after = rows(groups)
  for (const app of new Set([...JSON.parse(old), ...groups].map(g => g.app))) {
    const count = (a, b) => { const has = new Set(b); return a.filter(r => r.startsWith(`["${app}"`) && !has.has(r)).length }
    console.log(`${app}: ${count(after, before)} nya, ${count(before, after)} borta`)
  }
  console.log(old === text ? 'pass: assets/sok.json är i takt med apparna' : 'fail: assets/sok.json är gammal, kör node sok.mjs')
  process.exitCode = old === text ? 0 : 1
} else {
  writeFileSync(file, text)
  console.log(`assets/sok.json: ${groups.reduce((n, g) => n + g.items.length, 0)} namn`)
}
