import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head, Search } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import { Analytics } from '@vercel/analytics/next'
import 'nextra-theme-docs/style.css'
import './globals.css'
import { REPO } from '../../site.config.js'

const T = {
  ja: {
    title: '試練の塔 wiki',
    desc: 'Minecraft Java 版の配布ワールド「試練の塔」(Slay the Spire 風のダンジョン) の決まりと、カード・敵・出来事の一覧',
    search: '検索…', empty: '見つかりませんでした', error: '検索を読み込めませんでした', loading: '読み込み中…',
    toc: 'このページの目次', top: '上へ戻る', footer: '試練の塔 — Minecraft Java 版の配布ワールド。表は塔のソースから作っています。',
    theme: { dark: '暗い', light: '明るい', system: '端末に合わせる' }, prev: '前へ', next: '次へ'
  },
  en: {
    title: 'Tower of Trials wiki',
    desc: 'Rules, cards, enemies and events of Tower of Trials, a Slay the Spire style dungeon map for Minecraft Java Edition',
    search: 'Search…', empty: 'No results', error: 'Failed to load search', loading: 'Loading…',
    toc: 'On this page', top: 'Back to top', footer: 'Tower of Trials — a download map for Minecraft Java Edition. The tables are generated from the tower’s source.',
    theme: { dark: 'Dark', light: 'Light', system: 'System' }, prev: 'Previous', next: 'Next'
  }
}

export async function generateMetadata({ params }) {
  const { lang } = await params
  const t = T[lang] ?? T.ja
  return {
    title: { default: t.title, template: `%s – ${t.title}` },
    description: t.desc,
    metadataBase: new URL('https://wiki.enari-k.com')
  }
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params
  const t = T[lang] ?? T.ja
  const pageMap = await getPageMap(`/${lang}`)
  return (
    <html lang={lang} dir="ltr" suppressHydrationWarning>
      <Head />
      <body>
        <Layout
          navbar={<Navbar logo={<b>{t.title}</b>} projectLink={REPO} />}
          footer={<Footer>{t.footer}</Footer>}
          pageMap={pageMap}
          i18n={[{ locale: 'ja', name: '日本語' }, { locale: 'en', name: 'English' }]}
          docsRepositoryBase={`${REPO}/blob/main`}
          editLink={null}
          feedback={{ content: null }}
          copyPageButton={false}
          search={<Search placeholder={t.search} emptyResult={t.empty} errorText={t.error} loading={t.loading} />}
          toc={{ title: t.toc, backToTop: t.top }}
          themeSwitch={t.theme}
          navigation={{ prev: true, next: true }}
          sidebar={{ defaultMenuCollapseLevel: 1 }}
        >
          {children}
        </Layout>
        {/* Vercel Web Analytics: page views and referrers, no cookies (enable it in the Vercel project) */}
        <Analytics />
      </body>
    </html>
  )
}
