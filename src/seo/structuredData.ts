import type { Locale } from '@/i18n/context'
import { getPageMeta } from '@/i18n/pageMeta'
import { HTML_LANG, SITE, absoluteUrl } from '@/i18n/urls'

/** Chrome 应用商店地址：官网 CTA 与 JSON-LD 的 installUrl 共用 */
export const STORE_URL =
  'https://chromewebstore.google.com/detail/ieemaamnhefplfgcgdllcpdkbohleeee'

export function webSite(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'LingVa',
    url: absoluteUrl('/', locale),
    inLanguage: HTML_LANG[locale],
  }
}

export function softwareApplication(locale: Locale) {
  const meta = getPageMeta('/', locale)
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'LingVa',
    applicationCategory: 'BrowserApplication',
    operatingSystem: 'Chrome',
    url: absoluteUrl('/', locale),
    description: meta.description,
    inLanguage: HTML_LANG[locale],
    screenshot: `${SITE}/og-image.png`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    installUrl: STORE_URL,
  }
}
