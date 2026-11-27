import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/context'
import { localizePath } from '@/i18n/urls'

/** 站内绝对路径链接：自动带上当前语言前缀，中文页点出去不会掉回英文 */
export function LocalLink({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  const { locale } = useLocale()
  return (
    <Link to={localizePath(to, locale)} className={className}>
      {children}
    </Link>
  )
}
