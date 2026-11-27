import { Link, useLocation } from 'react-router-dom'
import { LOCALES, useLocale, type Locale } from './context'
import { HTML_LANG, contentPath, localizePath } from './urls'

const labels: Record<Locale, string> = { zh: '中文', en: 'EN' }

/**
 * 语言切换做成真链接而不是按钮：爬虫要靠它发现中文版，
 * 用户也能直接复制中文页地址分享。切换时保留当前页面和锚点。
 */
export default function LocaleSwitch({ className = '' }: { className?: string }) {
  const { locale } = useLocale()
  const { pathname, hash } = useLocation()
  const path = contentPath(pathname)

  return (
    <div
      role="group"
      aria-label="Language"
      className={`flex items-center rounded-full border border-gray-200 bg-white p-0.5 text-xs font-medium ${className}`}
    >
      {LOCALES.map((l) => (
        <Link
          key={l}
          to={localizePath(path, l) + hash}
          hrefLang={HTML_LANG[l]}
          aria-current={locale === l ? 'true' : undefined}
          className={`rounded-full px-2.5 py-1 transition ${
            locale === l ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-900'
          }`}
        >
          {labels[l]}
        </Link>
      ))}
    </div>
  )
}
