// 构建后把首页、帮助中心、隐私政策预渲染成静态 HTML，中英各一份，写进 dist。
//
// 1. 不执行 JS 的爬虫和社交平台分享卡片也能读到完整正文和各自的 title / description / OG 标签；
// 2. GitHub Pages 没有 SPA 回退：privacy、help 这类深链原本只能落到 404.html（HTTP 404 + JS 跳转），
//    Chrome 应用商店审核抓取隐私政策链接时会判定"无法访问"。生成 privacy.html、help.html 后，
//    GitHub Pages 会把 /privacy、/help 直接映射过去并返回 200；中文版同理落在 zh/ 目录下。
// 3. sitemap.xml 由同一份页面清单生成，URL 和 hreflang 不会和实际产物脱节。
//
// 页面加载后由 src/main.tsx 照常由 React 接管。
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { pathToFileURL } from 'node:url'

// 英文在根路径（已发布的地址保持不变），中文统一挂在 /zh 下；新增页面在这里加一行即可
const pages = [
  { path: '/', file: 'index.html' },
  { path: '/help', file: 'help.html' },
  { path: '/privacy', file: 'privacy.html' },
  { path: '/zh/', file: 'zh/index.html' },
  { path: '/zh/help', file: 'zh/help.html' },
  { path: '/zh/privacy', file: 'zh/privacy.html' },
]

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** 替换 <head> 里某个标签的 content / href，标签必须存在，避免模板改动后静默失效 */
function setTag(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: index.html 里找不到 ${pattern}`)
  return html.replace(pattern, (_, before, after) => `${before}${escapeAttr(value)}${after}`)
}

const template = await readFile('dist/index.html', 'utf-8')
const { render, pageMeta, contentPath, localeOf, absoluteUrl, alternates, HTML_LANG } = await import(
  pathToFileURL('dist-ssr/entry-prerender.js').href
)

for (const page of pages) {
  const key = contentPath(page.path)
  const locale = localeOf(page.path)
  const meta = pageMeta[key][locale]
  const url = absoluteUrl(page.path, locale)
  const alt = alternates(page.path)

  let html = template
  html = html.replace(/<html lang="[^"]*"/, `<html lang="${HTML_LANG[locale]}"`)
  html = html.replace(/<title>.*?<\/title>/, `<title>${escapeAttr(meta.title)}</title>`)
  html = setTag(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, meta.description)
  html = setTag(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, url)
  html = setTag(html, /(<link\s+rel="alternate"\s+hreflang="en"\s+href=")[^"]*(")/, alt.en)
  html = setTag(html, /(<link\s+rel="alternate"\s+hreflang="zh-CN"\s+href=")[^"]*(")/, alt.zh)
  html = setTag(html, /(<link\s+rel="alternate"\s+hreflang="x-default"\s+href=")[^"]*(")/, alt.xDefault)
  html = setTag(html, /(<meta\s+property="og:url"\s+content=")[^"]*(")/, url)
  html = setTag(html, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, meta.title)
  html = setTag(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, meta.description)
  html = setTag(html, /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, meta.title)
  html = setTag(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, meta.description)

  const body = await render(page.path)
  if (!html.includes('<div id="root"></div>')) throw new Error('prerender: index.html 里找不到空的 #root')
  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`)

  await mkdir(dirname(`dist/${page.file}`), { recursive: true })
  await writeFile(`dist/${page.file}`, html)
  console.log(`prerender: ${page.path} -> dist/${page.file} (${Math.round(html.length / 1024)} KB)`)
}

// sitemap 跟着同一份页面清单走：一条 URL 三种 hreflang，中英互指，x-default 指英文版
const entries = pages.map((page) => {
  const alt = alternates(page.path)
  return [
    '  <url>',
    `    <loc>${absoluteUrl(page.path, localeOf(page.path))}</loc>`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${alt.en}" />`,
    `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${alt.zh}" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${alt.xDefault}" />`,
    '  </url>',
  ].join('\n')
})

await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`,
)

await rm('dist-ssr', { recursive: true, force: true })
