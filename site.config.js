// The GitHub repository of this wiki. The download worlds are assets of its releases (not served by the wiki)
export const REPO = 'https://github.com/enari-k/spire-tower'
export const RELEASES = `${REPO}/releases/latest`
export const zipUrl = lang => `${REPO}/releases/latest/download/spire-tower-${lang}.zip`
// The Minecraft version the current download worlds are made for (change it together with the release)
export const MC_VERSION = '26.3'

// Landing page media. Leave empty until they exist (the sections are hidden)
export const TRAILER_YOUTUBE_ID = ''
// Images under public/, shown under the trailer, e.g. [{ src: '/media/act-map.jpg', ja: '幕の地図', en: 'The act map' }]
export const SCREENSHOTS = []
// Google Forms for playtest feedback, one per language (empty: the link is hidden)
export const FEEDBACK_URL = { ja: '', en: '' }
