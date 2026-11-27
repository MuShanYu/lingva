import type { Locale } from './context'

/** 站点正式地址：canonical、hreflang、sitemap 都从这里拼，改域名只改这一处 */
export const SITE = 'https://lingva.mushanyu.xyz'

/** 根路径是英文版（已收录的老地址保持不变），中文版统一挂在 /zh 下 */
export const DEFAULT_LOCALE: Locale = 'en'

const ZH = '/zh'

/** 去掉语言前缀和末尾斜杠：'/zh/help' -> '/help'，'/zh/' -> '/'，'/help/' -> '/help' */
export function contentPath(pathname: string): string {
  const bare = pathname === ZH || pathname.startsWith(`${ZH}/`) ? pathname.slice(ZH.length) || '/' : pathname
  return bare.replace(/(.)\/+$/, '$1')
}

export function localeOf(pathname: string): Locale {
  return pathname === ZH || pathname.startsWith(`${ZH}/`) ? 'zh' : DEFAULT_LOCALE
}

/** 语言前缀加在无前缀路径上：('/', 'zh') -> '/zh/'，('/help', 'zh') -> '/zh/help' */
export function localizePath(path: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return path
  return path === '/' ? `${ZH}/` : `${ZH}${path}`
}

export function absoluteUrl(path: string, locale: Locale): string {
  return SITE + localizePath(contentPath(path), locale)
}

/** <html lang> 与 JSON-LD 的 inLanguage 共用 */
export const HTML_LANG: Record<Locale, string> = { en: 'en', zh: 'zh-CN' }

/** hreflang 三件套；x-default 指向英文版，和搜索结果的默认落点一致 */
export function alternates(path: string): { en: string; zh: string; xDefault: string } {
  const p = contentPath(path)
  return { en: absoluteUrl(p, 'en'), zh: absoluteUrl(p, 'zh'), xDefault: absoluteUrl(p, 'en') }
}
