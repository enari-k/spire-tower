import { FEEDBACK_URL, MC_VERSION, SCREENSHOTS, TRAILER_YOUTUBE_ID } from '../site.config.js'
import { FeedbackLink } from './track'
import { Download } from './download'

const T = {
  ja: {
    eyebrow: 'Minecraft Java 版の配布ワールド',
    title: '試練の塔',
    lead: 'Slay the Spire 風のローグライク・ダンジョン。1階ずつ敵を倒し、3枚から1枚カードを選んで、自分だけの組み合わせで塔の頂上をめざす。',
    sub: '1人でも、友だちと4人まででも。Mod もプラグインもいりません。',
    toDownload: 'ダウンロード',
    toRules: '遊び方を見る',
    facts: [
      ['対応', `Minecraft Java 版 ${MC_VERSION}`],
      ['統合版', '非対応 (Java 版だけ)'],
      ['人数', '1〜4人 (「LAN に公開」か、自分で立てた Java 版のサーバーで)'],
      ['遊ぶ時間', '1幕 10〜15分、頂上まで1時間ほど'],
      ['言語', '日本語・英語 (別々の ZIP)'],
      ['必要なもの', 'なし (データパックだけで動きます)']
    ],
    featuresTitle: 'この塔のこと',
    features: [
      ['5つの職業', '剣士・狩人・魔術師・武僧・屍術師。闘志、印、魔法、構え、骨の従者と、職業ごとに戦い方がまるで違う。'],
      ['400枚近いカード', '報酬は毎回3枚から1枚。持てるのは10枚までなので、何を取って何を手放すかがビルドを決める。'],
      ['毎回変わる地図', '幕のはじめに地図ができる。戦闘・精鋭・休憩所・店・？・宝箱から、自分たちの道を選ぶ。'],
      ['番人と頂上', '10・20・30階に番人。炎・星・翠の3つの鍵をそろえると、頂上で塔の主が待つ。'],
      ['HP は自然に回復しない', '勝つと減った分の半分が戻るだけ。休むか、鍛えるか、賭けるか。'],
      ['アセンション', '制覇するたびに1段階ずつ難しく。最大10段階。']
    ],
    downloadTitle: 'ダウンロードと入れ方',
    steps: [
      'ZIP を展開 (右クリック →「すべて展開」) し、できたフォルダごと saves フォルダに入れる (Windows は Win+R で %appdata%\\.minecraft\\saves)',
      `Minecraft Java 版 ${MC_VERSION} を起動し、シングルプレイで「試練の塔」を開く`,
      'ロビーの金色の床に乗れば出発。友だちとは「LAN に公開」で'
    ],
    moreInstall: 'くわしい入れ方',
    moreTitle: 'もっと知る',
    more: [
      ['/ja/rules', '遊び方', 'HP と回復、倒れたとき、持てるカード'],
      ['/ja/classes', '職業とカード', '5つの職業の仕組みと全カード'],
      ['/ja/enemies', '敵', '階ごとの敵、精鋭、番人'],
      ['/ja/events', '？の部屋', '21種類の出来事']
    ],
    feedback: '遊んだら感想を教えてください',
    creators: '実況・配信・動画は自由です (収益化も可)。説明と素材は',
    creatorsLink: '実況・配信の方へ',
    shots: 'スクリーンショット'
  },
  en: {
    eyebrow: 'A download map for Minecraft Java Edition',
    title: 'Tower of Trials',
    lead: 'A Slay the Spire style roguelike dungeon. Beat the enemies one floor at a time, pick 1 of 3 cards, and climb the tower with a build of your own.',
    sub: 'Play alone or with up to 4 friends. No mods or plugins needed.',
    toDownload: 'Download',
    toRules: 'How to play',
    facts: [
      ['Version', `Minecraft Java Edition ${MC_VERSION}`],
      ['Bedrock', 'Not supported (Java Edition only)'],
      ['Players', '1-4 (Open to LAN, or your own Java server)'],
      ['Play time', '10-15 min per act, about an hour to the summit'],
      ['Languages', 'English and Japanese (separate ZIPs)'],
      ['Requires', 'Nothing else (runs on data packs only)']
    ],
    featuresTitle: 'What’s inside',
    features: [
      ['5 classes', 'Swordsman, Hunter, Mage, Monk and Necromancer. Fervor, Marks, spells, stances and a bone servant: each class fights its own way.'],
      ['Nearly 400 cards', 'Every reward is a pick of 1 out of 3, and you can hold only 10. What you take and what you let go makes your build.'],
      ['A new map every run', 'Each act starts with a map. Choose your path through fights, elites, rest sites, shops, ? rooms and treasure.'],
      ['Bosses and the summit', 'Bosses on floors 10, 20 and 30. Collect the Flame, Star and Jade keys and the Tower Lord awaits at the summit.'],
      ['No natural regeneration', 'Winning gives back only half of the HP you lost. Rest, forge, or gamble?'],
      ['Ascension', 'Each clear unlocks a harder level, up to 10.']
    ],
    downloadTitle: 'Download and install',
    steps: [
      'Extract the ZIP (right-click → “Extract All”) and put the whole folder you get into your saves folder (on Windows: Win+R, %appdata%\\.minecraft\\saves)',
      `Start Minecraft Java Edition ${MC_VERSION} and open “Tower of Trials” in Singleplayer`,
      'Step on the golden floor in the lobby to set off. Play with friends via Open to LAN'
    ],
    moreInstall: 'Full install guide',
    moreTitle: 'Learn more',
    more: [
      ['/en/rules', 'How to play', 'HP and healing, being downed, card limit'],
      ['/en/classes', 'Classes and cards', 'Each class’s mechanic and every card'],
      ['/en/enemies', 'Enemies', 'Enemies by floor, elites, bosses'],
      ['/en/events', '? rooms', '21 events']
    ],
    feedback: 'Played it? Tell us what you think',
    creators: 'Streams and videos are welcome, monetized too. Info and assets:',
    creatorsLink: 'For streamers and video creators',
    shots: 'Screenshots'
  }
}

export function Landing({ lang }) {
  const t = T[lang] ?? T.ja
  return (
    <div className="lp">
      <section className="lp-hero">
        <p className="lp-eyebrow">{t.eyebrow}</p>
        <h1 className="lp-title">{t.title}</h1>
        <p className="lp-lead">{t.lead}</p>
        <p className="lp-sub">{t.sub}</p>
        <div className="lp-actions">
          <a className="lp-btn lp-btn-main" href="#download">{t.toDownload}</a>
          <a className="lp-btn" href={`/${lang}/rules`}>{t.toRules}</a>
        </div>
      </section>

      {TRAILER_YOUTUBE_ID && (
        <div className="lp-video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${TRAILER_YOUTUBE_ID}`}
            title={t.title}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
      {SCREENSHOTS.length > 0 && (
        <div className="lp-shots" aria-label={t.shots}>
          {SCREENSHOTS.map(s => (
            <figure key={s.src}>
              <img src={s.src} alt={s[lang] ?? ''} loading="lazy" />
              <figcaption>{s[lang]}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <dl className="lp-facts">
        {t.facts.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      <h2 className="lp-h2">{t.featuresTitle}</h2>
      <div className="lp-grid">
        {t.features.map(([h, p]) => (
          <div className="lp-card" key={h}>
            <h3>{h}</h3>
            <p>{p}</p>
          </div>
        ))}
      </div>

      <h2 className="lp-h2" id="download">{t.downloadTitle}</h2>
      <Download lang={lang} />
      <ol className="lp-steps">
        {t.steps.map(s => <li key={s}>{s}</li>)}
      </ol>
      <p><a href={`/${lang}/download`}>{t.moreInstall} →</a></p>

      <h2 className="lp-h2">{t.moreTitle}</h2>
      <div className="lp-grid lp-grid-links">
        {t.more.map(([href, h, p]) => (
          <a className="lp-card lp-link" href={href} key={href}>
            <h3>{h}</h3>
            <p>{p}</p>
          </a>
        ))}
      </div>

      <div className="lp-foot">
        {FEEDBACK_URL[lang] && <p><FeedbackLink lang={lang} className="lp-btn">{t.feedback}</FeedbackLink></p>}
        <p>{t.creators} <a href={`/${lang}/creators`}>{t.creatorsLink}</a></p>
      </div>
    </div>
  )
}
