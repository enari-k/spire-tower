import nextra from 'nextra'

const withNextra = nextra({})

export default withNextra({
  // Nextra reads this for the two languages (content/ja and content/en)
  i18n: { locales: ['ja', 'en'], defaultLocale: 'ja' }
})
