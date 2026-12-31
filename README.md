# Tower of Trials / 試練の塔

A Slay the Spire style dungeon map for Minecraft Java Edition, and its wiki.
Minecraft Java 版で遊べる Slay the Spire 風のダンジョンのワールドと、その wiki です。

- Wiki: https://wiki.enari-k.com (日本語 / English)
- Download the world / ワールドのダウンロード: [Releases](../../releases/latest)
  (`spire-tower-ja.zip` 日本語版, `spire-tower-en.zip` English edition)

## The wiki

Built with [Nextra](https://nextra.site) 4 (Next.js) and deployed on Vercel.

```
npm install
npm run dev      # http://localhost:3000
npm run build    # also builds the search index (Pagefind, scripts/search-index.mjs)
```

- `content/ja/` and `content/en/` hold the pages of each language
- `index.mdx`, `rules.mdx`, `download.mdx` and the `_meta.js` files are written by hand
- Every other page (classes, cards, enemies, events, rest sites, shops, Ascension) is generated from the tower’s source
  by its wiki script. Don’t edit those by hand; they are overwritten on the next update
- `site.config.js` holds the repository URL and the Minecraft version of the current release
- Where visitors come from: each site where the wiki is linked gets its own entrance (`wiki.enari-k.com/yt`, `/pmc`, …, listed in
  `SOURCES` in `site.config.js`). The entrance is counted by Vercel Web Analytics, the browser remembers it for 30 days, and the
  download buttons then go through `/<lang>/dl/<site>-<zip>`, so downloads are counted per site too. The pages for these are made by
  `node scripts/make-track-pages.mjs` (run it after changing `SOURCES`); they are hidden from the menu and the search

The download worlds are release assets on GitHub, not files of this site.
