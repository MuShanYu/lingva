import type { Locale } from '@/i18n/context'
import { getPageMeta } from '@/i18n/pageMeta'
import { HTML_LANG, absoluteUrl, alternates, contentPath } from '@/i18n/urls'

/**
 * 客户端路由切换时同步 <head>。静态 HTML 里的同名标签由 scripts/prerender.mjs 写好，
 * 这里只按同样的规则改写，两边取值都来自 pageMeta 和 urls，不会各写一份。
 */
export function applyHead(pathname: string, locale: Locale) {
  const path = contentPath(pathname)
  const meta = getPageMeta(path, locale)
  const url = absoluteUrl(path, locale)
  const alt = alternates(path)

  document.documentElement.lang = HTML_LANG[locale]
  document.title = meta.title

  const set = (selector: string, attr: string, value: string) => {
    document.querySelector(selector)?.setAttribute(attr, value)
  }

  set('meta[name="description"]', 'content', meta.description)
  set('link[rel="canonical"]', 'href', url)
  set('link[hreflang="en"]', 'href', alt.en)
  set('link[hreflang="zh-CN"]', 'href', alt.zh)
  set('link[hreflang="x-default"]', 'href', alt.xDefault)
  set('meta[property="og:url"]', 'content', url)
  set('meta[property="og:title"]', 'content', meta.title)
  set('meta[property="og:description"]', 'content', meta.description)
  set('meta[name="twitter:title"]', 'content', meta.title)
  set('meta[name="twitter:description"]', 'content', meta.description)
}
