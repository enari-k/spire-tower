// Sends / to /ja or /en (from the browser's language, or the language picked before)
export { proxy } from 'nextra/locales'

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|icon.svg|apple-icon.png|manifest|_pagefind|_vercel|media).*)']
}
