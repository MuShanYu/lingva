import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { LocaleContext } from './context'
import { applyHead } from '@/seo/head'
import { localeOf } from './urls'

/**
 * 语言由 URL 决定（英文在根路径，中文在 /zh 下），不存 localStorage：
 * 同一条链接在任何浏览器、任何爬虫眼里都是同一个语言版本，切语言就是换 URL。
 */
export function LocaleProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const locale = localeOf(pathname)

  useEffect(() => {
    applyHead(pathname, locale)
  }, [pathname, locale])

  return <LocaleContext.Provider value={{ locale }}>{children}</LocaleContext.Provider>
}
