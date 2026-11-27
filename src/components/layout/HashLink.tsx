import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLocale } from '@/i18n/context'
import { contentPath, localizePath } from '@/i18n/urls'

interface HashLinkProps {
  href: string
  className?: string
  children: ReactNode
}

/**
 * 导航里 `#anchor` 形式的链接：不在当前语言首页时先带上首页前缀再定位锚点，
 * 已在首页时只更新 hash。实际滚动交给 App 里的 ScrollRestoration，
 * 因为跨路由跳转时目标元素要等首页挂载后才存在。
 * 站内绝对路径（/help、/privacy）按当前语言补前缀。
 */
export function HashLink({ href, className, children }: HashLinkProps) {
  const { pathname } = useLocation()
  const { locale } = useLocale()
  const home = localizePath('/', locale)

  const to = !href.startsWith('#') ? localizePath(href, locale) : contentPath(pathname) === '/' ? href : `${home}${href}`

  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  )
}
