// Writes the hidden pages that count where visitors come from (see SOURCES in site.config.js):
//   content/<lang>/<key>.mdx      the entrance wiki.enari-k.com/<key> (the proxy adds the language)
//   content/<lang>/dl/<site>-<zip>.mdx  a download of the ja or en ZIP by someone from that site ("wiki": no entrance), then the ZIP
// and the block between "track:start" and "track:end" in content/<lang>/_meta.js that hides them.
// Run it after changing SOURCES: node scripts/make-track-pages.mjs
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { SOURCES } from '../site.config.js'

const keys = Object.keys(SOURCES)
const sites = ['wiki', ...keys]
const pages = sites.flatMap(s => ['ja', 'en'].map(zip => `${s}-${zip}`))
const hidden = "{ display: 'hidden', theme: { layout: 'full', toc: false, breadcrumb: false, pagination: false, timestamp: false, copyPage: false } }"
const title = { ja: '試練の塔', en: 'Tower of Trials' }

for (const lang of ['ja', 'en']) {
  const dir = `content/${lang}`
  mkdirSync(`${dir}/dl`, { recursive: true })
  // remove pages of keys that are gone
  for (const f of readdirSync(`${dir}/dl`, { withFileTypes: true }).filter(e => e.isFile()).map(e => e.name)) {
    if (!pages.includes(f.replace(/\.mdx$/, '')) && f !== '_meta.js') rmSync(`${dir}/dl/${f}`)
  }
  for (const k of keys) {
    writeFileSync(`${dir}/${k}.mdx`, `---\ntitle: ${title[lang]}\n---\n\nimport { Entrance } from '../../components/track'\n\n<Entrance lang="${lang}" src="${k}" />\n`)
  }
  mkdirSync(`${dir}/dl`, { recursive: true })
  for (const p of pages) {
    writeFileSync(`${dir}/dl/${p}.mdx`, `---\ntitle: ${title[lang]}\n---\n\nimport { Fetching } from '../../../components/track'\n\n<Fetching lang="${lang}" zip="${p.split('-').pop()}" />\n`)
  }
  writeFileSync(`${dir}/dl/_meta.js`, `// Made by scripts/make-track-pages.mjs\nexport default {\n${pages.map(p => `  '${p}': ${hidden}`).join(',\n')}\n}\n`)
  const meta = readFileSync(`${dir}/_meta.js`, 'utf8')
  const block = `  // track:start (scripts/make-track-pages.mjs: the entrances and download counters, hidden)\n${[...keys, 'dl'].map(k => `  '${k}': ${hidden},`).join('\n')}\n  // track:end\n`
  const next = meta.includes('// track:start')
    ? meta.replace(/  \/\/ track:start[\s\S]*?\/\/ track:end\n/, block)
    : meta.replace(/\n}\s*$/, `,\n${block}}\n`)
  writeFileSync(`${dir}/_meta.js`, next.replace(',,', ','))
}
console.log(`entrances: ${keys.join(' ')} / download counters: ${sites.join(' ')}`)
