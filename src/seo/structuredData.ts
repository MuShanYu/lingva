import type { Locale } from '@/i18n/context'
import { getPageMeta } from '@/i18n/pageMeta'
import { HTML_LANG, SITE, absoluteUrl } from '@/i18n/urls'

/** Chrome 应用商店地址：审核通过后填这里，官网 CTA 和 JSON-LD 的 installUrl 一起生效 */
export const STORE_URL: string | null = null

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
    ...(STORE_URL ? { installUrl: STORE_URL } : {}),
  }
}
