// The GitHub repository of this wiki. The download worlds are assets of its releases (not served by the wiki)
export const REPO = 'https://github.com/enari-k/spire-tower'
export const RELEASES = `${REPO}/releases/latest`
export const zipUrl = lang => `${REPO}/releases/latest/download/spire-tower-${lang}.zip`
// The Minecraft version the current download worlds are made for (change it together with the release)
export const MC_VERSION = '26.3'
// The version of the current download worlds. Change it together with content/*/changelog.mdx (and name the GitHub release after it)
export const WORLD_VERSION = { name: '1.2.0', date: '2027-01-02' }

// Landing page media. Leave empty until they exist (the sections are hidden)
export const TRAILER_YOUTUBE_ID = ''
// Images under public/, shown under the trailer, e.g. [{ src: '/media/act-map.jpg', ja: '幕の地図', en: 'The act map' }]
// Cut from play recordings (promo/film, chat blurred). 3 per row: features, then classes in game order.
// src: the Japanese page (Japanese tower), srcEn: the English page (English tower, promo/film/edit/make-shots-en.mjs). en: the caption of srcEn
export const SCREENSHOTS = [
  { src: '/media/pick-a-card.jpg', srcEn: '/media/pick-a-card-en.jpg', ja: '勝つたびに、3枚から1枚選ぶ', en: 'Pick 1 of 3 cards after every win' },
  { src: '/media/sinking-vault.jpg', srcEn: '/media/sinking-vault-en.jpg', ja: '？の部屋: 沈む宝物庫', en: 'A ? room: the Sinking Vault' },
  { src: '/media/magma-king.jpg', srcEn: '/media/tower-warden-en.jpg', ja: '番人: 溶岩の王', en: 'Boss: the Tower Warden' },
  { src: '/media/hunter-explosive-arrow.jpg', srcEn: '/media/hunter-golem-en.jpg', ja: '狩人: 爆裂矢', en: 'Hunter: a crossbow and an iron golem companion' },
  { src: '/media/mage-fire-wand.jpg', srcEn: '/media/mage-fire-wand-en.jpg', ja: '魔術師: 火の杖', en: 'Mage: Fire Wand' },
  { src: '/media/monk-surge.jpg', srcEn: '/media/monk-wrath-en.jpg', ja: '武僧: 怒涛の衝撃波', en: 'Monk: entering Wrath stance' }
]
// Where visitors come from. Each site gets its own entrance, wiki.enari-k.com/<key>, counted by Vercel Web Analytics;
// the wiki then remembers the key (30 days, in the browser) and downloads go through /<lang>/dl/<key>-<zip> so they are counted per site too
// (no key: "wiki"). to: the page the entrance opens; form: the answer prefilled in the feedback form's "where did you hear about it"
export const SOURCES = {
  yt: { to: '', form: 'YouTube' }, // trailer description and pinned comment
  ch: { to: '', form: 'YouTube' }, // YouTube channel links
  pmc: { to: 'download', form: 'Planet Minecraft' },
  mm: { to: 'download', form: 'MinecraftMaps' },
  x: { to: '', form: { ja: 'X などの SNS', en: 'X or other social media' } },
  dm: { to: '', form: null } // messages to streamers
}
// entry.<number> of that question in each form (addSourceQuestion in promo/make-feedback-forms.gs logs it). Empty: no prefill
export const FEEDBACK_SOURCE_ENTRY = { ja: 'entry.1389374561', en: 'entry.1704114516' }
// Google Forms for playtest feedback, one per language (empty: the link is hidden)
export const FEEDBACK_URL = {
  ja: 'https://docs.google.com/forms/d/e/1FAIpQLSctNX6ZdqsNY6fxOELsl8QeLq3_iR2T1mwyp1tIu9Ji64SFSg/viewform',
  en: 'https://docs.google.com/forms/d/e/1FAIpQLSd48q8t7Zt5QrCYdC_rSFVy594PmEmKMBfnv0WpME8mkkE7VQ/viewform'
}
