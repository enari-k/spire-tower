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

// Run go() once Vercel Web Analytics has had time to send this page's view, or after 1.5 s (script blocked or not enabled)
function afterCounted(go) {
  let done = false
  const once = () => { if (!done) { done = true; go() } }
  const started = Date.now()
  const poll = setInterval(() => {
    const s = document.querySelector('script[src*="insights/script"],script[src*="vercel-scripts"]')
    if (s) {
      clearInterval(poll)
      s.addEventListener('load', () => setTimeout(once, 300))
      s.addEventListener('error', once)
    } else if (Date.now() - started > 1500) clearInterval(poll)
  }, 50)
  setTimeout(once, 1500)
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
