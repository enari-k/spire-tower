'use client'
// Counting where visitors come from (see SOURCES in site.config.js). Nothing personal is stored: only the entrance key and when it was used
import { useEffect, useState } from 'react'
import { FEEDBACK_SOURCE_ENTRY, FEEDBACK_URL, SOURCES, zipUrl } from '../site.config.js'

const KEY = 'spire-src'
const DAYS = 30

export function savedSource() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (v && SOURCES[v.src] && Date.now() - v.t < DAYS * 864e5) return v.src
  } catch {}
  return null
}

// Run go() once Vercel Web Analytics has sent this page's view (the fetch to its data-view-endpoint has finished),
// at once if its script fails to load (blocked), and after 4 s at the latest (Analytics off, slow phone)
function afterCounted(go) {
  let done = false
  const timers = []
  let obs
  const once = () => {
    if (done) return
    done = true
    timers.forEach(clearTimeout)
    obs?.disconnect()
    go()
  }
  timers.push(setTimeout(once, 4000))
  const watch = script => {
    const endpoint = script.dataset.viewEndpoint
    script.addEventListener('error', once)
    if (!endpoint || typeof PerformanceObserver === 'undefined') return
    const sent = list => list.getEntries().some(e => new URL(e.name, location.href).pathname === endpoint)
    if (sent(performance)) return once()
    obs = new PerformanceObserver(list => { if (sent(list)) once() })
    obs.observe({ type: 'resource', buffered: true })
  }
  const find = () => document.querySelector('script[data-sdkn^="@vercel/analytics"]')
  const s = find()
  if (s) return watch(s)
  const poll = setInterval(() => {
    const s = find()
    if (s) { clearInterval(poll); watch(s) }
  }, 50)
  timers.push(setTimeout(() => clearInterval(poll), 4000))
}

const T = {
  ja: { open: '試練の塔 wiki へ移動しています…', openLink: '移動しないときはこちら', dl: 'ダウンロードを始めています…', dlLink: '始まらないときはこちら', install: 'ZIP の入れ方を見る' },
  en: { open: 'Taking you to the Tower of Trials wiki…', openLink: 'Click here if nothing happens', dl: 'Starting your download…', dlLink: 'Click here if it doesn’t start', install: 'How to install the ZIP' }
}
const box = { margin: '4em auto', textAlign: 'center', lineHeight: 2 }

// wiki.enari-k.com/<key>: remember the key, then open the page for that site
export function Entrance({ lang, src }) {
  const t = T[lang] ?? T.ja
  const to = `/${lang}${SOURCES[src].to ? '/' + SOURCES[src].to : ''}`
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify({ src, t: Date.now() })) } catch {}
    afterCounted(() => location.replace(to))
  }, [src, to])
  return <div style={box} data-pagefind-ignore="all"><p>{t.open}</p><p><a href={to}>{t.openLink}</a></p></div>
}

// /<lang>/dl/<key>-<zip>: counted as a page view, then the ZIP from GitHub (the page stays, with the install steps)
export function Fetching({ lang, zip }) {
  const t = T[lang] ?? T.ja
  const url = zipUrl(zip)
  useEffect(() => { afterCounted(() => location.replace(url)) }, [url])
  return <div style={box} data-pagefind-ignore="all"><p>{t.dl}</p><p><a href={url}>{t.dlLink}</a></p><p><a href={`/${lang}/download#${lang === 'ja' ? '入れ方' : 'how-to-install'}`}>{t.install}</a></p></div>
}

// The download buttons: through /<lang>/dl/<key>-<zip> so each site's downloads are counted
export function useDownloadHref(lang) {
  const [src, setSrc] = useState('wiki')
  useEffect(() => { setSrc(savedSource() ?? 'wiki') }, [])
  return zip => `/${lang}/dl/${src}-${zip}`
}

// A link to the feedback form, with "where did you hear about it" filled in when we know
export function FeedbackLink({ lang, className, children }) {
  const base = FEEDBACK_URL[lang]
  const [href, setHref] = useState(base)
  useEffect(() => {
    const src = savedSource()
    const f = src && SOURCES[src].form
    const val = f && (typeof f === 'string' ? f : f[lang])
    const entry = FEEDBACK_SOURCE_ENTRY[lang]
    if (entry && val) setHref(`${base}?usp=pp_url&${entry}=${encodeURIComponent(val)}`)
  }, [base, lang])
  if (!base) return null
  return <a className={className} href={href}>{children}</a>
}
