/**
 * 运行手册档案馆：构建后验证关键SEO产物和阅读入口，避免把无索引或无规范链接的站点发布出去。
 */
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

const DIST = path.join(process.cwd(), '.vitepress', 'dist')
const expectedBase = process.env.VITEPRESS_EXPECTED_BASE ?? '/'
const normalizedBase = (() => {
  const trimmed = expectedBase.trim().replace(/^\/+|\/+$/g, '')
  return trimmed ? `/${trimmed}/` : '/'
})()
const requiredFiles = ['index.html', '404.html', 'robots.txt', 'sitemap.xml', 'site.webmanifest', 'favicon.ico', 'apple-touch-icon.png', 'og-handbook.svg', 'og-handbook.png', 'og-handbook-chapters.png', 'og-handbook-appendices.png', 'og-handbook-learn.png', 'og-handbook-cases.png', 'llms.txt', 'llms-full.txt', 'feed.xml', 'handbook/preface.html', 'handbook/ai-strategy-and-alignment.html', 'templates.html', 'lightweight-start.html', 'download.html', 'quickstart.html', 'executive-summary.html', 'learn/enterprise-ai/index.html', 'learn/ai-agent/index.html', 'learn/ai-reliability/index.html', 'about.html']
const failures = []

async function findHtmlFiles(directory, prefix = '') {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const relative = path.join(prefix, entry.name)
    if (entry.isDirectory()) files.push(...await findHtmlFiles(path.join(directory, entry.name), relative))
    if (entry.isFile() && entry.name.endsWith('.html')) files.push(relative)
  }
  return files
}

const metaContent = (html, attribute, value) => {
  const tag = (html.match(/<meta\b[^>]*>/gi) ?? []).find((candidate) => new RegExp(`${attribute}="${value}"`, 'i').test(candidate))
  return tag?.match(/content="([^"]*)"/i)?.[1] ?? ''
}
const jsonLd = (html) => {
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  if (!match) return null
  try { return JSON.parse(match[1]) } catch { return null }
}
const visibleText = (html) => (html.split('<body>')[1] ?? html)
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/gi, '"')
  .replace(/&amp;/gi, '&')
  .replace(/&lt;/gi, '<')
  .replace(/&gt;/gi, '>')
  .replace(/\s+/g, ' ')
const normalizedText = (text) => text.replace(/\s/g, '')
const seenTitles = new Map()
const seenDescriptions = new Map()

for (const file of requiredFiles) {
  try { await readFile(path.join(DIST, file)) } catch { failures.push(`缺少构建产物：${file}`) }
}

// 本站 PDF 只通过 GitHub Raw 分发；不要复制进 public/，否则静态托管无法补充 canonical 或 X-Robots-Tag。
const distFiles = await readdir(DIST, { recursive: true }).catch(() => [])
for (const file of distFiles) {
  if (String(file).toLowerCase().endsWith('.pdf')) failures.push(`PDF 不应发布到本站静态产物，以免与 HTML 形成重复索引：${file}`)
}

const index = await readFile(path.join(DIST, 'index.html'), 'utf8').catch(() => '')
const sitemap = await readFile(path.join(DIST, 'sitemap.xml'), 'utf8').catch(() => '')
const robots = await readFile(path.join(DIST, 'robots.txt'), 'utf8').catch(() => '')
for (const signal of ['rel="canonical"', 'name="robots"', 'property="og:title"', 'property="og:image:width"', 'name="twitter:card"', 'application/ld+json', 'G-13K05JQ5Z9', 'lang="zh-Hans"', 'rel="apple-touch-icon"', 'href="/favicon.ico"']) {
  if (!index.includes(signal)) failures.push(`首页缺少SEO信号：${signal}`)
}
if (normalizedBase !== '/' && !index.includes(`href="${normalizedBase}assets/`)) {
  failures.push(`首页未使用预期的项目页资源前缀：${normalizedBase}`)
}
if (index.includes('layout: page')) failures.push('首页frontmatter被错误渲染为正文。')
if (!index.includes('og-handbook.png')) failures.push('首页未使用PNG社交分享图。')
if (index.includes('og-handbook.svg')) failures.push('首页仍将SVG用作社交分享图。')
const notFound = await readFile(path.join(DIST, '404.html'), 'utf8').catch(() => '')
if (!notFound.includes('name="robots" content="noindex, nofollow"')) failures.push('404页面缺少noindex索引控制。')
const startPage = await readFile(path.join(DIST, 'start.html'), 'utf8').catch(() => '')
for (const phrase of ['企业 AI 落地合规清单', 'Agent 幂等性设计与重复写入', 'Text-to-SQL 评测与受控取数']) {
  if (!startPage.includes(phrase)) failures.push(`从问题开始页缺少具体检索意图入口：${phrase}`)
}
for (const [file, anchor] of [
  ['handbook/security-and-compliance.html', '七、安全合规自检清单'],
  ['handbook/agent-and-automation-governance.html', '_4-状态机、结构化约束与幂等恢复-限制轨道-而非要求模型更聪明'],
  ['handbook/public-cases-and-teaching-scenarios.html', '_1-场景-a-只读-text-to-sql-取数辅助-数据边界控制']
]) {
  const target = await readFile(path.join(DIST, file), 'utf8').catch(() => '')
  if (!target.includes(`id="${anchor}"`)) failures.push(`具体问题入口的目标锚点不存在：${file}#${anchor}`)
}
if (!sitemap.includes('https://handbook.sanage.xyz/handbook/preface')) failures.push('站点地图未包含手册章节入口。')
if (!sitemap.includes('https://handbook.sanage.xyz/handbook/ai-strategy-and-alignment')) failures.push('站点地图未包含战略章节。')
if (!sitemap.includes('https://handbook.sanage.xyz/quickstart')) failures.push('站点地图未包含快速开始页面。')
if (!sitemap.includes('https://handbook.sanage.xyz/executive-summary')) failures.push('站点地图未包含高管执行摘要页面。')
if (!sitemap.includes('https://handbook.sanage.xyz/lightweight-start')) failures.push('站点地图未包含轻量启动页面。')
if (!sitemap.includes('https://handbook.sanage.xyz/learn/enterprise-ai')) failures.push('站点地图未包含学习专题入口。')
if (!sitemap.includes('https://handbook.sanage.xyz/about')) failures.push('站点地图未包含关于作者页面。')
if (!robots.includes('https://handbook.sanage.xyz/sitemap.xml')) failures.push('robots.txt 未声明站点地图。')
if (sitemap.includes('https://handbook.sanage.xyz/404')) failures.push('站点地图不应包含 404 页面。')
for (const entry of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  if (!entry[1].includes('<lastmod>')) {
    const loc = entry[1].match(/<loc>([^<]+)<\/loc>/)?.[1] ?? '(未知 URL)'
    failures.push(`sitemap 条目缺少 lastmod：${loc}`)
  }
}
if (!sitemap.includes('<loc>https://handbook.sanage.xyz/</loc><lastmod>')) failures.push('站点地图缺少首页条目。')
if (!/https:\/\/handbook\.sanage\.xyz\/<\/loc><lastmod>[^<]*<\/lastmod><changefreq>weekly<\/changefreq><priority>1\.0<\/priority>/.test(sitemap)) {
  failures.push('首页在站点地图中应标记为 weekly / priority 1.0。')
}

// ---- GEO 入口：清单必须完整且每条链接都命中线上 canonical ----
const SITE = 'https://handbook.sanage.xyz'
const canonicals = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]))
const llms = await readFile(path.join(DIST, 'llms.txt'), 'utf8').catch(() => '')
const llmsFull = await readFile(path.join(DIST, 'llms-full.txt'), 'utf8').catch(() => '')
const feed = await readFile(path.join(DIST, 'feed.xml'), 'utf8').catch(() => '')
const selfLinks = new Set([`${SITE}/llms-full.txt`, `${SITE}/feed.xml`])
const llmsLinks = [...llms.matchAll(/\]\((https:\/\/handbook\.sanage\.xyz\/[^)]*)\)/g)].map((match) => match[1])
if (!llms.startsWith('# 企业 AI 落地实战手册')) failures.push('llms.txt 缺少标准 H1 项目名。')
if (!llms.includes('> ')) failures.push('llms.txt 缺少块引用摘要。')
for (const link of llmsLinks) {
  if (!selfLinks.has(link) && !canonicals.has(link)) failures.push(`llms.txt 中的链接未命中 canonical：${link}`)
}
const listed = new Set(llmsLinks.filter((link) => !selfLinks.has(link)))
const coreCanonicals = new Set([...canonicals].filter((url) => {
  const pathname = new URL(url).pathname
  if (pathname.startsWith('/handbook/') || pathname === '/templates') return true
  if (pathname.startsWith('/appendices/')) return pathname !== '/appendices/about-the-author'
  if (pathname.startsWith('/learn/')) return !/^\/learn\/[^/]+\/?$/.test(pathname)
  return false
}))
for (const url of coreCanonicals) {
  if (!listed.has(url)) failures.push(`llms.txt 缺少核心方法页面：${url}`)
}
for (const url of listed) {
  if (!coreCanonicals.has(url)) failures.push(`llms.txt 混入了非核心或重复页面：${url}`)
}
for (const required of [
  'URL: https://handbook.sanage.xyz/handbook/preface',
  'URL: https://handbook.sanage.xyz/appendices/reusable-checklists-and-templates',
  'URL: https://handbook.sanage.xyz/learn/enterprise-ai/implementation',
  'https://github.com/betta-labs/ai-stable-output-handbook/blob/main/schemas/agent-contract.schema.json'
]) {
  if (!llmsFull.includes(required)) failures.push(`llms-full.txt 缺少核心正文或契约链接：${required}`)
}
for (const excluded of [
  'URL: https://handbook.sanage.xyz/updates',
  'URL: https://handbook.sanage.xyz/download',
  'URL: https://handbook.sanage.xyz/about',
  'URL: https://handbook.sanage.xyz/cases/',
  'URL: https://handbook.sanage.xyz/evidence/'
]) {
  if (llmsFull.includes(excluded)) failures.push(`llms-full.txt 应排除站务、导航或证据页面：${excluded}`)
}
if (llms.includes('https://handbook.sanage.xyz/updates') || llms.includes('https://handbook.sanage.xyz/download')) {
  failures.push('llms.txt 不应收录版本历史或下载说明。')
}
if (!feed.includes('<rss version="2.0"') || !feed.includes('<item>')) failures.push('feed.xml 不是有效的 RSS 2.0 订阅源。')
const feedLinks = [...feed.matchAll(/<link>([^<]+)<\/link>/g)].map((match) => match[1])
for (const link of feedLinks) {
  if (link !== `${SITE}/` && !canonicals.has(link)) failures.push(`feed.xml 中的链接未命中 canonical：${link}`)
}

// 分组分享图：按路由前缀选择，避免 56 页共用一张卡片。
const ogGroupFor = (file) => {
  if (file.startsWith('handbook/')) return 'og-handbook-chapters.png'
  if (file.startsWith('appendices/') || file === 'templates.html') return 'og-handbook-appendices.png'
  if (file.startsWith('learn/')) return 'og-handbook-learn.png'
  if (/^(cases|evidence|facts)\//.test(file)) return 'og-handbook-cases.png'
  return 'og-handbook.png'
}

for (const file of await findHtmlFiles(DIST)) {
  const html = await readFile(path.join(DIST, file), 'utf8')
  if (file === '404.html') continue
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim() ?? ''
  const description = metaContent(html, 'name', 'description')
  const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)?.[1] ?? ''
  const robotsMeta = metaContent(html, 'name', 'robots')
  if (!title) failures.push(`${file} 缺少页面标题。`)
  if (!description) failures.push(`${file} 缺少页面摘要。`)
  else if (description.length < 50) failures.push(`${file} 页面摘要过短（${description.length} 字），不利于搜索结果摘录。`)
  if (title.length > 70) failures.push(`${file} 页面标题过长（${title.length} 字），搜索结果会被截断。`)
  if (!canonical.startsWith('https://handbook.sanage.xyz/')) failures.push(`${file} 缺少自定义域名canonical。`)
  if (/^learn\/[^/]+\/index\.html$/.test(file) && !canonical.endsWith('/')) failures.push(`${file} 的 canonical 应为目录式（带尾斜杠）。`)
  if (!robotsMeta.includes('index, follow')) failures.push(`${file} 缺少可索引robots规则。`)
  if (file !== 'index.html' && /href="(\.\/\.\.\/|\.\/(facts|evidence|handbook|appendices|learn)\/)/.test(html)) {
    failures.push(`${file} 包含未重写为路由的源码路径链接。`)
  }
  for (const signal of ['property="og:title"', 'property="og:image"', 'name="twitter:card"', 'application/ld+json']) {
    if (!html.includes(signal)) failures.push(`${file} 缺少页面级SEO信号：${signal}`)
  }
  const expectedOg = `${SITE}/${ogGroupFor(file)}`
  const ogImage = metaContent(html, 'property', 'og:image')
  if (ogImage !== expectedOg) failures.push(`${file} 应使用分组分享图 ${ogGroupFor(file)}，实际为 ${ogImage}。`)
  if (!metaContent(html, 'property', 'og:image:alt')) failures.push(`${file} 缺少 og:image:alt。`)
  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    const image = match[0]
    if (!/alt="[^"]+"/i.test(image)) {
      const line = html.slice(0, match.index).split('\n').length
      failures.push(`${file}:${line} 图片缺少有效 alt 属性：${image.slice(0, 120)}`)
    }
  }
  const ogTitle = metaContent(html, 'property', 'og:title')
  const bareTitle = title.replace(/｜企业 AI 落地实战手册$/, '').trim()
  // 首页刻意使用 titleTemplate: false 与带副标题的 <title>，只要求品牌名前缀一致。
  if (ogTitle && (file === 'index.html' ? !bareTitle.startsWith(ogTitle) : bareTitle !== ogTitle)) {
    failures.push(`${file} 的 <title> 与 og:title 不一致：${bareTitle} / ${ogTitle}`)
  }
  const ld = jsonLd(html)
  if (!ld) failures.push(`${file} 的 JSON-LD 无法解析或缺失。`)
  else {
    const graph = ld['@graph'] ?? []
    const crumb = graph.find((node) => node['@type'] === 'BreadcrumbList')
    if (crumb) {
      const urls = crumb.itemListElement.map((item) => item.item)
      if (new Set(urls).size !== urls.length) failures.push(`${file} 的面包屑包含重复 URL：${urls.join(' → ')}`)
    }
    const book = graph.find((node) => node['@type'] === 'Book')
    if (book && book['@id'] !== 'https://handbook.sanage.xyz/#book') failures.push(`${file} 的 Book 实体缺少稳定 @id。`)
    if (file === 'index.html' && !book) failures.push('首页缺少 Book 实体。')
    const article = graph.find((node) => node['@type'] === 'Article' || node['@type'] === 'TechArticle')
    if (article) {
      if (!article['@id']) failures.push(`${file} 的 Article 缺少 @id。`)
      if (article.datePublished) failures.push(`${file} 仍声明无逐页依据的 datePublished。`)
      if (!article.dateModified) failures.push(`${file} 的 Article 缺少可核验的 dateModified。`)
      if (article.isPartOf?.['@id'] !== 'https://handbook.sanage.xyz/#book') failures.push(`${file} 的 Article.isPartOf 未引用单一 Book 实体。`)
    }
    if (file === 'handbook/agent-and-automation-governance.html' && article?.['@type'] !== 'TechArticle') {
      failures.push('Agent 治理章节应使用 TechArticle，而不是泛化为 Article。')
    }
    if (article && (article.author?.['@id'] !== 'https://handbook.sanage.xyz/#author' || article.author?.url !== 'https://handbook.sanage.xyz/appendices/about-the-author')) {
      failures.push(`${file} 的文章作者未关联稳定的 Person 实体与作者页。`)
    }
    const howTo = graph.find((node) => node['@type'] === 'HowTo')
    if (file === 'learn/enterprise-ai/implementation.html') {
      if (!howTo) failures.push('五步落地页缺少 HowTo 结构化数据。')
      else {
        const steps = howTo.step ?? []
        if (steps.length !== 5) failures.push(`五步落地页的 HowTo 应为 5 步，当前为 ${steps.length} 步。`)
        const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((match) => match[1]))
        const text = normalizedText(visibleText(html))
        for (const step of steps) {
          const anchor = String(step.url ?? '').split('#')[1]
          if (!anchor || !ids.has(anchor)) failures.push(`HowTo 步骤锚点无效：${step.name}`)
          if (!step.name || !text.includes(normalizedText(step.name))) failures.push(`HowTo 步骤名未出现在可见正文：${step.name}`)
          if (!step.text || !text.includes(normalizedText(step.text))) failures.push(`HowTo 步骤说明未出现在可见正文：${step.name}`)
        }
      }
    } else if (howTo) {
      failures.push(`${file} 不应在没有明确可见步骤时声明 HowTo。`)
    }
    if (file === 'index.html' && book) {
      const parts = book.hasPart ?? []
      if (parts.length < 18) failures.push(`首页 Book.hasPart 应列出正文各章，当前仅 ${parts.length} 项。`)
      if (parts.some((part) => !String(part.url ?? '').startsWith('https://handbook.sanage.xyz/'))) failures.push('首页 Book.hasPart 存在非本站 URL。')
      if (!graph.some((node) => node['@type'] === 'Organization' && node['@id'] === 'https://handbook.sanage.xyz/#publisher')) failures.push('首页缺少出版方 Organization 实体。')
      if (!graph.some((node) => node['@type'] === 'Person' && node['@id'] === 'https://handbook.sanage.xyz/#author')) failures.push('首页缺少作者 Person 实体。')
    }
    const termSet = graph.find((node) => node['@type'] === 'DefinedTermSet')
    if (file === 'appendices/glossary.html') {
      if (!termSet) failures.push('术语表缺少 DefinedTermSet 结构化数据。')
      else {
        const terms = termSet.hasDefinedTerm ?? []
        if (terms.length < 40) failures.push(`术语表 DefinedTermSet 词条过少：${terms.length} 条。`)
        const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((match) => match[1]))
        for (const term of terms) {
          const anchor = String(term.url ?? '').split('#')[1]
          if (!anchor || !ids.has(anchor)) failures.push(`术语表 DefinedTerm 锚点无效：${term.name}`)
        }
      }
    }
    const itemList = graph.find((node) => node['@type'] === 'ItemList')
    if (file === 'templates.html' || file === 'appendices/reusable-checklists-and-templates.html') {
      if (!itemList) failures.push(`${file} 缺少模板 ItemList 结构化数据。`)
      else {
        if (itemList.numberOfItems !== 55 || itemList.itemListElement?.length !== 55) failures.push(`${file} 的模板 ItemList 应为 55 项。`)
        const appendix = await readFile(path.join(DIST, 'appendices/reusable-checklists-and-templates.html'), 'utf8').catch(() => '')
        for (const item of itemList.itemListElement ?? []) {
          const anchor = String(item.url ?? '').split('#')[1]
          if (!anchor || !appendix.includes(`id="${anchor}"`)) failures.push(`${file} 的模板条目不指向真实锚点：${item.name}`)
        }
      }
    }
    const faq = graph.find((node) => node['@type'] === 'FAQPage')
    if (faq) {
      const answer = faq.mainEntity[0].acceptedAnswer.text
      if (!normalizedText(visibleText(html)).includes(normalizedText(answer))) failures.push(`${file} 的 FAQPage 答案与正文可见文本不一致。`)
    }
  }
  if (title) {
    const prior = seenTitles.get(title)
    if (prior) failures.push(`${file} 与 ${prior} 使用重复标题：${title}`)
    else seenTitles.set(title, file)
  }
  if (description) {
    const prior = seenDescriptions.get(description)
    if (prior) failures.push(`${file} 与 ${prior} 使用重复摘要。`)
    else seenDescriptions.set(description, file)
  }
}

if (failures.length) {
  console.error('站点校验失败：')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log('站点校验通过：关键页面、SEO头信息、sitemap 与 robots.txt 均已生成。')
