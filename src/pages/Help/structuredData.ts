import type { Locale } from '@/i18n/context'
import { faqGroups } from './faq'

/**
 * FAQPage 只收纯文本答案：带链接的那几条是 JSX，转文本会把链接文字和句子缝在一起，
 * 宁可少几条，也不输出读起来断句的答案。
 */
export function faqPage(locale: Locale) {
  const questions = faqGroups[locale]
    .flatMap((group) => group.items)
    .filter((item): item is { q: string; a: string } => typeof item.a === 'string')
    .map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    }))

  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: questions }
}
