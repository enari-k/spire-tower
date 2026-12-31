'use client'
import { MC_VERSION, RELEASES, WORLD_VERSION } from '../site.config.js'
import { useDownloadHref } from './track'

const T = {
  ja: { ja: '日本語版をダウンロード', en: '英語版 (English) をダウンロード', all: 'すべての版 (GitHub のリリース)', now: 'いまの版', log: '更新履歴', issues: '既知の問題' },
  en: { en: 'Download the English edition', ja: 'Download the Japanese edition (日本語版)', all: 'All versions (GitHub releases)', now: 'Current version', log: 'Changelog', issues: 'Known issues' }
}

const box = { display: 'inline-block', padding: '0.6em 1.1em', margin: '0.3em 0.6em 0.3em 0', borderRadius: 8, fontWeight: 600, textDecoration: 'none' }

// The ZIPs are served by GitHub (release assets), not by this site. The buttons go through /<lang>/dl/... to count downloads per site
export function Download({ lang }) {
  const t = T[lang]
  const href = useDownloadHref(lang)
  const order = lang === 'en' ? ['en', 'ja'] : ['ja', 'en']
  return (
    <div style={{ margin: '1em 0' }}>
      {order.map((l, i) => (
        <a key={l} href={href(l)} style={{ ...box, background: i === 0 ? '#2563eb' : 'transparent', color: i === 0 ? '#fff' : 'inherit', border: '1px solid #2563eb' }}>
          {t[l]}
        </a>
      ))}
      <div style={{ marginTop: '0.4em' }}>
        {t.now}: {WORLD_VERSION.name} ({WORLD_VERSION.date}) ・ <a href={`/${lang}/changelog`}>{t.log}</a> ・ <a href={`/${lang}/known-issues`}>{t.issues}</a> ・ <a href={RELEASES}>{t.all}</a>
      </div>
    </div>
  )
}

export function WorldVersion() {
  return `${WORLD_VERSION.name} (${WORLD_VERSION.date})`
}

export function Version() {
  return MC_VERSION
}
