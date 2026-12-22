/**
 * 构建后生成 GEO 入口文件：llms.txt / llms-full.txt / feed.xml。
 *
 * 数据源刻意选择构建产物（sitemap.xml + 各页 HTML），而不是源码路由表：
 * 这样清单里的每条 URL 都与线上 canonical 完全一致，源码增删页面时无需同步维护第二份路由。
 * 由 docs:build 在 vitepress build 之后调用，产物直接落在 .vitepress/dist 根目录。
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, '.vitepress', 'dist')
const SITE_URL = 'https://handbook.sanage.xyz'
import { VERSION } from './version.mjs'
const BOOK_NAME = '企业 AI 落地实战手册'
const SUMMARY = '面向业务、交付、治理与工程团队，提供从自诊断、最小闭环、上下文工程、Agent 治理、评测体系到合规回退的可复用方法与模板，把 AI 从个人提效推进为可复核、可维护、可接管的稳定产出运行系统。'

const decode = (value) => value
  .replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ')

const metaContent = (html, attribute, value) => {
  const tag = (html.match(/<meta\b[^>]*>/gi) ?? []).find((candidate) => new RegExp(`${attribute}="${value}"`, 'i').test(candidate))
  return decode(tag?.match(/content="([^"]*)"/i)?.[1] ?? '')
}

/** 把 VitePress 正文 HTML 转成适合 LLM 阅读的带层级纯文本。 */
function docToText(html) {
  const start = html.search(/<div[^>]*class="vp-doc[^>]*>/)
  let fragment = ''
  if (start >= 0) {
    const rest = html.slice(start)
    const pager = rest.search(/<div[^>]*class="pager/)
    fragment = pager > 0 ? rest.slice(0, pager) : rest.slice(0, 200000)
  } else {
    fragment = html.split('<body>')[1] ?? html
  }
  return decode(fragment
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<a class="header-anchor"[\s\S]*?<\/a>/gi, '')
    .replace(/<span class="lang">[\s\S]*?<\/span>/gi, '')
    .replace(/<h([1-6])[^>]*>/gi, (_m, level) => `\n\n${'#'.repeat(Number(level))} `)
    .replace(/<\/h[1-6]>/gi, '\n\n')
    .replace(/<\/(p|li|tr|blockquote|div|pre|table|section)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/t[dh]>/gi, ' | ')
    .replace(/<[^>]+>/g, ''))
    .split('\n').map((line) => line.replace(/[ \t]+/g, ' ').trim()).filter(Boolean)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function groupOf(pathname) {
  if (pathname.startsWith('/handbook/')) return '手册正文（16 章、开篇与后记）'
  if (pathname.startsWith('/appendices/') || pathname === '/templates') return '附录与方法资产'
  if (pathname.startsWith('/learn/')) return '按问题检索的专题'
  if (/^\/(cases|evidence|facts)\//.test(pathname)) return '案例与证据'
  return '阅读入口'
}
const GROUP_ORDER = ['阅读入口', '手册正文（16 章、开篇与后记）', '附录与方法资产', '按问题检索的专题', '案例与证据']

async function main() {
  const sitemap = await readFile(path.join(DIST, 'sitemap.xml'), 'utf8')
  // lastmod 由 git 提交时间生成；尚未提交的新页面会缺少该字段，不能因此被 GEO 清单静默丢弃。
  const entries = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)]
    .map((match) => ({ url: match[1], lastmod: match[2] || null }))
  if (!entries.length) throw new Error('sitemap.xml 中没有可用于生成 GEO 清单的条目。')
  const fallbackLastmod = entries.map((entry) => entry.lastmod).filter(Boolean).sort().at(-1)
    ?? new Date().toISOString().slice(0, 10)
  // 新页面在首次提交前没有 git 历史，VitePress 会漏写 lastmod；sitemap 本身也要补齐，
  // 不能只在 llms / feed 的派生数据里补，否则 Google 读到的仍是缺失 lastmod 的版本。
  const missingLastmod = entries.filter((entry) => !entry.lastmod)
  if (missingLastmod.length) {
    let patched = sitemap
    for (const entry of missingLastmod) {
      patched = patched.replace(`<loc>${entry.url}</loc></url>`, `<loc>${entry.url}</loc><lastmod>${fallbackLastmod}</lastmod></url>`)
    }
    await writeFile(path.join(DIST, 'sitemap.xml'), patched, 'utf8')
  }
  for (const entry of entries) if (!entry.lastmod) entry.lastmod = fallbackLastmod

  const pages = []
  for (const entry of entries) {
    let pathname
    try { pathname = new URL(entry.url).pathname } catch { continue }
    const decoded = decodeURIComponent(pathname)
    const file = decoded === '/'
      ? 'index.html'
      : decoded.endsWith('/') ? `${decoded.slice(1)}index.html` : `${decoded.slice(1)}.html`
    let html
    try { html = await readFile(path.join(DIST, file), 'utf8') } catch { continue }
    pages.push({
      ...entry,
      pathname: decoded,
      title: metaContent(html, 'property', 'og:title') || BOOK_NAME,
      description: metaContent(html, 'name', 'description'),
      group: groupOf(decoded),
      text: docToText(html)
    })
  }
  if (pages.length !== entries.length) throw new Error(`有 ${entries.length - pages.length} 条 canonical 找不到对应 HTML，GEO 清单已中止生成。`)

  // ---- llms.txt：站点级机器可读清单 ----
  const llms = [`# ${BOOK_NAME}`, '', `> ${SUMMARY}`, '',
    `版本 ${VERSION} · ${pages.length} 个可索引页面 · 许可 CC BY-NC 4.0 · 内容真源为仓库 Markdown，引用请以各页 canonical URL 为准。`, '']
  for (const group of GROUP_ORDER) {
    const items = pages.filter((page) => page.group === group)
    if (!items.length) continue
    llms.push(`## ${group}`, '')
    for (const page of items) {
      llms.push(`- [${page.title}](${page.url})${page.description ? `: ${page.description}` : ''}`)
    }
    llms.push('')
  }
  llms.push('## 可选', '',
    `- [全文聚合（llms-full.txt）](${SITE_URL}/llms-full.txt): 全部 ${pages.length} 页正文按分组聚合，便于一次性读取。`,
    `- [更新订阅（feed.xml）](${SITE_URL}/feed.xml): 按 sitemap 最后修改时间生成的 RSS 2.0 订阅源。`, '')
  await writeFile(path.join(DIST, 'llms.txt'), llms.join('\n'), 'utf8')

  // ---- llms-full.txt：全文聚合 ----
  const newest = entries.map((entry) => entry.lastmod).sort().at(-1)
  const full = [`# ${BOOK_NAME}（全文聚合）`, '',
    `> 由构建产物生成，按 ${GROUP_ORDER.length} 个分组聚合 ${pages.length} 页正文；内容截至 ${newest}。页面内相对链接不在此文件中展开，请以每节标注的 URL 为准。`, '']
  for (const group of GROUP_ORDER) {
    const items = pages.filter((page) => page.group === group)
    if (!items.length) continue
    full.push(`# ${group}`, '')
    for (const page of items) {
      full.push(`## ${page.title}`, '', `URL: ${page.url}`, '', page.text || page.description, '', '---', '')
    }
  }
  await writeFile(path.join(DIST, 'llms-full.txt'), full.join('\n'), 'utf8')

  // ---- feed.xml：更新发现通道 ----
  const xmlEscape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const recent = [...pages].sort((a, b) => b.lastmod.localeCompare(a.lastmod)).slice(0, 20)
  const items = recent.map((page) => [
    '  <item>',
    `    <title>${xmlEscape(page.title)}</title>`,
    `    <link>${xmlEscape(page.url)}</link>`,
    `    <guid isPermaLink="true">${xmlEscape(page.url)}</guid>`,
    `    <pubDate>${new Date(`${page.lastmod}T00:00:00Z`).toUTCString()}</pubDate>`,
    `    <description>${xmlEscape(page.description)}</description>`,
    '  </item>'
  ].join('\n')).join('\n')
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${BOOK_NAME}</title>
  <link>${SITE_URL}/</link>
  <description>${xmlEscape(SUMMARY)}</description>
  <language>zh-Hans</language>
  <lastBuildDate>${new Date(`${newest}T00:00:00Z`).toUTCString()}</lastBuildDate>
  <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>
`
  await writeFile(path.join(DIST, 'feed.xml'), feed, 'utf8')

  console.log(`GEO 产物已生成：llms.txt（${pages.length} 条）、llms-full.txt、feed.xml（${recent.length} 条）。`)
}

main().catch((error) => { console.error(error.message ?? error); process.exit(1) })
