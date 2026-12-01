import { IconKey, IconDoc, IconBook, IconChartLine, IconImage } from '@/components/icons'
import Reveal from '@/components/Reveal'
import { useContent } from '@/i18n/context'

const content = {
  zh: {
    title: '你的翻译，只属于你',
    desc: '本地优先不是一句口号，而是每一类数据的默认去向。只有漫画图片，以及手动开启的 PDF 扫描页识别与版面增强会经过 LingVa 识别服务器，处理完即丢弃、不保存。',
    items: [
      { icon: IconKey, title: 'API 密钥', desc: '仅保存在本机 chrome.storage，不经过任何中间服务器。' },
      { icon: IconDoc, title: '翻译内容', desc: '由浏览器直接发送给你自己配置的翻译引擎，LingVa 不设代理、不经手内容。' },
      { icon: IconBook, title: '历史与生词本', desc: '仅保存在本机浏览器的 IndexedDB 中，随时可清空。' },
      { icon: IconChartLine, title: '用量统计', desc: '无埋点、不上传，所有统计数据只在本机计算与存储。' },
      { icon: IconImage, title: '漫画与 PDF 识别', desc: '漫画图片、PDF 扫描页及版面增强页面（附带该页文字与位置）仅用于识别与版面分析，处理完即丢弃，不保存内容与原始 IP。' },
    ],
  },
  en: {
    title: 'Your translations belong to you',
    desc: 'Local-first isn’t a slogan — it’s where every kind of data goes by default. Only manga images, and opt-in PDF scanned-page recognition and layout enhancement, pass through LingVa’s recognition servers — discarded right after processing and never stored.',
    items: [
      { icon: IconKey, title: 'API keys', desc: 'Stored only in your local chrome.storage, never routed through any intermediate server.' },
      { icon: IconDoc, title: 'Translated text', desc: 'Sent by your browser directly to the engine you configured. LingVa runs no proxy and never touches your content.' },
      { icon: IconBook, title: 'History & vocabulary', desc: 'Stored only in your browser’s IndexedDB, and can be cleared anytime.' },
      { icon: IconChartLine, title: 'Usage stats', desc: 'No tracking, no uploads. All statistics are computed and stored locally.' },
      { icon: IconImage, title: 'Manga & PDF recognition', desc: 'Manga images, scanned PDF pages, and layout-enhanced pages (with page text and positions) are processed for recognition and layout analysis only, then discarded — neither content nor raw IPs are stored.' },
    ],
  },
}

export default function Trust() {
  const t = useContent(content)

  return (
    <section id="trust" className="bg-white px-6 py-24">
      <Reveal className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-gray-900 sm:text-4xl">{t.title}</h2>
          <p className="mt-4 text-gray-500">
            {t.desc}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {t.items.map((item) => (
            <div key={item.title} className="rounded-2xl border border-gray-200 bg-white p-6">
              <item.icon className="h-6 w-6 text-brand" />
              <h3 className="mt-4 text-sm font-medium text-gray-900">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
