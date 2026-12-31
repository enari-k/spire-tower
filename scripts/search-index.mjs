// Builds the Pagefind search index from the prerendered pages (runs after `next build`).
//
// Locally, Next.js writes the pages to .next/server/app/**/*.html. On Vercel, Next.js 16 runs with Vercel's
// build adapter, which stores them elsewhere under .next. So this searches .next for files that are HTML
// pages of /ja or /en (by their content, not their name), and writes the index both to public/_pagefind and,
// when they exist, to the folders Vercel uploads static files from.
import { existsSync } from 'node:fs'
import { open, readdir, readFile, realpath, stat } from 'node:fs/promises'
import path from 'node:path'
import * as pagefind from 'pagefind'
import { SOURCES } from '../site.config.js'

const SKIP_DIRS = new Set(['cache', 'node_modules', 'chunks', 'static', 'turbopack', 'types', 'trace', 'diagnostics'])
const SKIP_EXT = /\.(js|mjs|cjs|map|json|rsc|meta|css|wasm|txt|segment\.rsc|woff2?|png|jpe?g|svg|ico)$/
const LANG = /(?:^|\/)((?:ja|en)(?:\/[^/]+)*)$/

// Vercel's .next has symbolic links to folders: follow them, but visit each real folder once
const visited = new Set()
async function walk(dir, out = []) {
  try {
    const real = await realpath(dir)
    if (visited.has(real)) return out
    visited.add(real)
  } catch {
    return out
  }
  let entries
  try {
    entries = await readdir(dir, { withFileTypes: true })
  } catch {
    return out
  }
  for (const e of entries) {
    const p = path.join(dir, e.name)
    let isDir = e.isDirectory()
    if (e.isSymbolicLink()) {
      try {
        isDir = (await stat(p)).isDirectory()
      } catch {
        continue
      }
    }
    if (isDir) {
      if (!SKIP_DIRS.has(e.name)) await walk(p, out)
    } else if (!SKIP_EXT.test(e.name)) out.push(p)
  }
  return out
}

async function head(file) {
  const fh = await open(file, 'r')
  try {
    const buf = Buffer.alloc(64)
    const { bytesRead } = await fh.read(buf, 0, 64, 0)
    return buf.subarray(0, bytesRead).toString('utf8')
  } finally {
    await fh.close()
  }
}

// Page path of a file: the part from "ja" or "en" on, without extensions ("…/app/ja/classes/hunter.html" -> "ja/classes/hunter")
function pagePath(file) {
  const parts = path.relative('.next', file).split(path.sep)
  parts[parts.length - 1] = parts[parts.length - 1].split('.')[0]
  const m = parts.join('/').match(LANG)
  return m ? m[1] : null
}

// The entrances (wiki.enari-k.com/<key>) and the download-counting pages only send visitors on
const SKIP = new RegExp('^(ja|en)/(' + Object.keys(SOURCES).join('|') + '|dl/.*)$')
const pages = new Map()
const where = new Map()
for (const file of await walk('.next')) {
  const rel = pagePath(file)
  if (!rel || pages.has(rel) || SKIP.test(rel)) continue
  let start
  try {
    start = await head(file)
  } catch {
    continue
  }
  if (!/^\s*<!doctype html/i.test(start)) continue
  pages.set(rel, await readFile(file, 'utf8'))
  const dir = path.dirname(path.relative('.next', file)).split(path.sep)[0]
  where.set(dir, (where.get(dir) ?? 0) + 1)
}
console.log(`search index: ${pages.size} pages (${[...where].map(([d, n]) => `${n} in .next/${d}`).join(', ')})`)
if (!pages.size) {
  console.error('search index: no prerendered pages found under .next')
  for (const d of ['.next/output', '.next/adapter', '.next/server/app', '.next/server/app/ja']) {
    if (existsSync(d)) console.error(`  ${d}: ${(await readdir(d)).slice(0, 40).join(' ')}`)
  }
  process.exit(1)
}

const { index } = await pagefind.createIndex({})
for (const [rel, html] of pages) {
  const { errors } = await index.addHTMLFile({ sourcePath: `${rel}.html`, content: html })
  if (errors.length) console.error(`  ${rel}: ${errors.join('; ')}`)
}
const outputs = ['public/_pagefind']
for (const d of ['.vercel/output/static', '.next/output/static']) if (existsSync(d)) outputs.push(`${d}/_pagefind`)
for (const outputPath of outputs) {
  const { errors } = await index.writeFiles({ outputPath })
  if (errors.length) throw new Error(errors.join('; '))
  console.log(`search index: wrote ${outputPath}`)
}
if (existsSync('.next/output')) console.log(`  .next/output: ${(await readdir('.next/output')).join(' ')}`)
await pagefind.close()
