// Builds the Pagefind search index from the prerendered pages (runs after `next build`).
//
// Locally, Next.js writes the pages to .next/server/app/**/*.html. On Vercel, Next.js 16 runs with Vercel's
// build adapter, which may put them elsewhere and collects public/ during `next build`. So this looks for the
// pages in a few places and writes the index both to public/_pagefind and, when it exists, to
// .vercel/output/static/_pagefind (the folder Vercel uploads).
import { existsSync } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import * as pagefind from 'pagefind'

const LANG_DIR = /^(ja|en)(\/|$)/
const PAGE = /(\.prerender-fallback\.html|\.html|\.body)$/

async function walk(dir, out = []) {
  let entries
  try {
    entries = await readdir(dir, { withFileTypes: true })
  } catch {
    return out
  }
  for (const e of entries) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (e.name !== 'cache' && e.name !== 'node_modules') await walk(p, out)
    } else if (PAGE.test(e.name)) out.push(p)
  }
  return out
}

// Places to look, in order
const ROOTS = ['.next/server/app', '.vercel/output/static', '.vercel/output/functions']

let pages = []
for (const root of ROOTS) {
  const found = []
  for (const file of await walk(root)) {
    const rel = path.relative(root, file).split(path.sep).join('/').replace(/\.func\//, '/').replace(PAGE, '')
    if (!LANG_DIR.test(rel)) continue
    const html = await readFile(file, 'utf8')
    if (!/<html[\s>]/i.test(html)) continue
    found.push({ rel, html })
  }
  if (found.length) {
    console.log(`search index: ${found.length} pages from ${root}`)
    pages = found
    break
  }
}
if (!pages.length) {
  console.error('search index: no prerendered pages found. Looked in: ' + ROOTS.join(', '))
  for (const d of ['.next', '.next/server', '.vercel/output']) {
    if (existsSync(d)) console.error(`  ${d}: ${(await readdir(d)).join(' ')}`)
  }
  process.exit(1)
}

const seen = new Set()
const { index } = await pagefind.createIndex({})
for (const { rel, html } of pages) {
  if (seen.has(rel)) continue
  seen.add(rel)
  const { errors } = await index.addHTMLFile({ sourcePath: `${rel}.html`, content: html })
  if (errors.length) console.error(`  ${rel}: ${errors.join('; ')}`)
}
const outputs = ['public/_pagefind']
if (existsSync('.vercel/output/static')) outputs.push('.vercel/output/static/_pagefind')
for (const outputPath of outputs) {
  const { errors } = await index.writeFiles({ outputPath })
  if (errors.length) throw new Error(errors.join('; '))
  console.log(`search index: wrote ${outputPath} (${seen.size} pages)`)
}
await pagefind.close()
