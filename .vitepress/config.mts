/**
 * 运行手册档案馆：以证据、版本、控制点和任务分流组织阅读。
 * 该配置只提供阅读层；仓库根目录的Markdown、事实卡与证据包仍是唯一内容真源。
 */
import { defineConfig } from 'vitepress'
import type { DefaultTheme } from 'vitepress'
import path from 'node:path'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { pageMeta, pageRoutes, routeForSource } from './page-meta'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SITE_URL = 'https://handbook.sanage.xyz'
const WEBSITE_ID = `${SITE_URL}/#website`
const BOOK_ID = `${SITE_URL}/#book`
const REPOSITORY_URL = 'https://github.com/betta-labs/enterprise-ai-handbook'
const DEFAULT_DESCRIPTION = '《企业 AI 落地实战手册》面向业务、交付、治理与工程团队，提供企业 AI 落地方法、实施指南，以及从最小闭环、上下文工程、Agent 治理、评测体系到合规回退的可复用方法与模板。'
const requestedBase = process.env.VITEPRESS_BASE ?? '/'
const BASE = (() => {
  const trimmed = requestedBase.trim().replace(/^\/+|\/+$/g, '')
  return trimmed ? `/${trimmed}/` : '/'
})()
const assetUrl = (file: string) => `${BASE}${file.replace(/^\//, '')}`
const OG_IMAGE = `${SITE_URL}/og-handbook.png`
const OG_IMAGE_ALT = '企业 AI 落地实战手册：从最小闭环到可复核、可维护、可接管的运行系统'
const OG_GROUPS: { test: (route: string) => boolean; image: string; alt: string }[] = [
  { test: (route) => route.startsWith('/handbook/'), image: `${SITE_URL}/og-handbook-chapters.png`, alt: '企业 AI 落地实战手册·手册正文：16 章方法体系，从自诊断到治理、评测与合规回退' },
  { test: (route) => route.startsWith('/appendices/') || route === '/templates', image: `${SITE_URL}/og-handbook-appendices.png`, alt: '企业 AI 落地实战手册·附录 A–G：清单模板、指标口径与故障案例集' },
  { test: (route) => route.startsWith('/learn/'), image: `${SITE_URL}/og-handbook-learn.png`, alt: '企业 AI 落地实战手册·专题速查：落地、ROI、Agent 治理与稳定产出' },
  { test: (route) => /^\/(cases|evidence|facts)(\/|$)/.test(route), image: `${SITE_URL}/og-handbook-cases.png`, alt: '企业 AI 落地实战手册·案例与证据：公开案例、试点证据包与事实卡' }
]
function ogFor(source: string): { image: string; alt: string } {
  const route = routeForSource(source)
  return OG_GROUPS.find((group) => group.test(route)) ?? { image: OG_IMAGE, alt: OG_IMAGE_ALT }
}
const AUTHOR_URL = `${SITE_URL}/about`
const AUTHOR_ID = `${SITE_URL}/#author`
const PUBLISHER_ID = `${SITE_URL}/#publisher`
const PUBLISHER = { '@type': 'Organization', '@id': PUBLISHER_ID, name: 'SANAGE', url: 'https://sanage.xyz/' }

// VitePress 死链检查按源码路径比较，而本站把源码重写为英文路由；
// 这里从 pageRoutes 生成合法路径白名单（含路由与源码两种形式），避免误报。
const knownLinkPaths = new Set<string>()
for (const source of Object.keys(pageRoutes)) {
  const withoutExt = source.replace(/\.md$/, '')
  knownLinkPaths.add(withoutExt)
  knownLinkPaths.add(withoutExt.replace(/\/index$/, ''))
  knownLinkPaths.add(routeForSource(source).replace(/^\//, '').replace(/\/$/, ''))
}
// 源码路径 → 重写路径 的反查表：相对链接按源码目录书写，而不是按重写后的路由目录。
const sourceByRewritten = new Map<string, string>()
for (const [source, rewritten] of Object.entries(pageRoutes)) sourceByRewritten.set(rewritten, source)

// 章题短名集中维护：侧栏与导航只引用此表，避免长章题在全站多处重复维护。
const CHAPTER_SHORT_TITLES: Record<string, string> = {
  '/handbook/preface': '自序',
  '/handbook/ai-strategy-and-alignment': '开篇 企业 AI 战略与业务对齐',
  '/handbook/why-ai-output-is-unstable': '第 1 章 企业 AI 为什么难以稳定产出',
  '/handbook/diagnose-your-constraint': '第 2 章 自诊断：定位你的真实问题',
  '/handbook/calibrate-ai-capabilities': '第 3 章 认知校准：AI 的真实能力边界',
  '/handbook/from-generation-to-reproducible-workflows': '第 4 章 从单次生成到可复现工作流',
  '/handbook/data-knowledge-and-context': '第 5 章 数据、知识与上下文',
  '/handbook/design-a-minimum-closed-loop': '第 6 章 场景落地：最小闭环设计',
  '/handbook/daily-human-ai-collaboration': '第 7 章 员工工作方法：人机协作的日常实践',
  '/handbook/scale-use-cases-with-priority': '第 8 章 从 1 到 N：多场景扩展与优先级管理',
  '/handbook/agent-and-automation-governance': '第 9 章 Agent 与自动化：决策框架与治理要点',
  '/handbook/rag-finetuning-and-multimodal': '第 10 章 能力专题：RAG、微调与多模态的适用判断',
  '/handbook/value-and-evaluation': '第 11 章 价值评估与评测体系',
  '/handbook/governance-and-organization': '第 12 章 治理与组织协同',
  '/handbook/human-ai-collaboration-and-work': '第 13 章 人机协同与组织生产方式',
  '/handbook/ai-dependency-and-resilience': '第 14 章 AI 依赖、韧性与运营准备度',
  '/handbook/security-and-compliance': '第 15 章 安全与合规',
  '/handbook/public-cases-and-teaching-scenarios': '第 16 章 公开案例、教学情景与完整案例集',
  '/handbook/afterword': '后记 从个人提效到企业级稳定产出',
}

const chapterLink = (link: string) => ({ text: CHAPTER_SHORT_TITLES[link] ?? link, link })

const handbookSidebar: DefaultTheme.SidebarItem[] = [
  { text: '阅读入口', collapsed: false, items: [
    { text: '从问题开始', link: '/start' },
    { text: '轻量启动（小团队）', link: '/lightweight-start' },
    { text: '角色化快速开始', link: '/quickstart' },
    { text: '高管执行摘要', link: '/executive-summary' },
    { text: '模板与 L0 资产', link: '/templates' },
    chapterLink('/handbook/preface')
  ] },
  { text: '一、选对问题', collapsed: false, items: [
    chapterLink('/handbook/ai-strategy-and-alignment'),
    chapterLink('/handbook/why-ai-output-is-unstable'),
    chapterLink('/handbook/diagnose-your-constraint'),
    chapterLink('/handbook/calibrate-ai-capabilities')
  ] },
  { text: '二、做出第一个', collapsed: true, items: [
    chapterLink('/handbook/from-generation-to-reproducible-workflows'),
    chapterLink('/handbook/data-knowledge-and-context'),
    chapterLink('/handbook/design-a-minimum-closed-loop'),
    chapterLink('/handbook/daily-human-ai-collaboration')
  ] },
  { text: '三、扩大与深化', collapsed: true, items: [
    chapterLink('/handbook/scale-use-cases-with-priority'),
    chapterLink('/handbook/agent-and-automation-governance'),
    chapterLink('/handbook/rag-finetuning-and-multimodal'),
    chapterLink('/handbook/value-and-evaluation')
  ] },
  { text: '四、治理、组织与底线', collapsed: true, items: [
    chapterLink('/handbook/governance-and-organization'),
    chapterLink('/handbook/human-ai-collaboration-and-work'),
    chapterLink('/handbook/ai-dependency-and-resilience'),
    chapterLink('/handbook/security-and-compliance')
  ] },
  { text: '案例与收束', collapsed: true, items: [
    chapterLink('/handbook/public-cases-and-teaching-scenarios'),
    chapterLink('/handbook/afterword')
  ] },
  { text: '附录与方法资产', collapsed: true, items: [
    { text: '模板总览', link: '/templates' },
    { text: '附录 A：清单与模板', link: '/appendices/reusable-checklists-and-templates' },
    { text: '附录 B：指标与评测', link: '/appendices/metrics-and-evaluation' },
    { text: '附录 C：工具与平台参考', link: '/appendices/tools-and-platforms' },
    { text: '附录 D：来源与事实维护', link: '/appendices/sources-cases-and-fact-maintenance' },
    { text: '附录 E：关于作者', link: '/appendices/about-the-author' },
    { text: '附录 F：术语表', link: '/appendices/glossary' },
    { text: '附录 G：Failure Casebook', link: '/appendices/ai-failure-casebook' }
  ] }
]

const sidebar: DefaultTheme.Sidebar = {
  '/learn/': [
    { text: '返回主手册', items: [
      { text: '《企业 AI 落地实战手册》首页', link: '/' },
      { text: '完整目录与正文', link: '/handbook/preface' }
    ] },
    { text: '专题入口', items: [
      { text: '企业 AI 落地指南', link: '/learn/enterprise-ai' },
      { text: '企业 AI Agent 落地指南', link: '/learn/ai-agent' },
      { text: 'AI 输出质量与稳定产出指南', link: '/learn/ai-reliability' }
    ] },
    { text: '企业 AI 落地', collapsed: false, items: [
      { text: '企业 AI 怎么落地', link: '/learn/enterprise-ai/implementation' },
      { text: '最小闭环怎么设计', link: '/learn/enterprise-ai/minimum-closed-loop' },
      { text: 'AI ROI 怎么算', link: '/learn/enterprise-ai/roi' }
    ] },
    { text: '企业 AI Agent', collapsed: false, items: [
      { text: 'AI Agent 如何治理', link: '/learn/ai-agent/governance' },
      { text: 'Agent 与工作流的区别', link: '/learn/ai-agent/workflow-vs-agent' }
    ] },
    { text: 'AI 稳定产出', collapsed: false, items: [
      { text: 'AI 输出不稳定怎么办', link: '/learn/ai-reliability/output-quality' },
      { text: '企业 AI 知识库怎么建设', link: '/learn/ai-reliability/knowledge-base' },
      { text: 'AI 效果怎么评测', link: '/learn/ai-reliability/evaluation' }
    ] }
  ],
  '/handbook/': handbookSidebar,
  '/appendices/': handbookSidebar,
  '/start': handbookSidebar,
  '/quickstart': handbookSidebar,
  '/lightweight-start': handbookSidebar,
  '/executive-summary': handbookSidebar,
  '/templates': handbookSidebar,
  '/download': handbookSidebar,
  '/updates': handbookSidebar,
  '/about': handbookSidebar,
  '/cases/': [
    { text: '企业 AI 落地案例库', items: [
      { text: '案例库首页', link: '/cases/' }, { text: '案例与证据阅读指南', link: '/cases/guide' }, { text: '案例写作模板', link: '/cases/template' },
      { text: 'OpenAI 企业案例', link: '/cases/openai-enterprise' }, { text: 'Anthropic 企业实践', link: '/cases/anthropic-enterprise' }
    ] },
    { text: '关联资产', items: [
      { text: '第 16 章：公开案例、教学情景与完整案例集', link: '/handbook/public-cases-and-teaching-scenarios' },
      { text: 'P2 试点证据包', link: '/evidence/pilot-evidence-pack' },
      { text: '模型与工具事实卡登记册', link: '/facts/model-and-tool-fact-register' }
    ] }
  ],
  '/evidence/': [{ text: '证据与案例', items: [
    { text: '案例库首页', link: '/cases/' }, { text: '案例与证据阅读指南', link: '/cases/guide' }, { text: 'P2 试点证据包', link: '/evidence/pilot-evidence-pack' }, { text: '模型与工具事实卡登记册', link: '/facts/model-and-tool-fact-register' }
  ] }],
  '/facts/': [{ text: '动态事实', items: [
    { text: '模型与工具事实卡登记册', link: '/facts/model-and-tool-fact-register' }, { text: '来源与事实维护规范', link: '/appendices/sources-cases-and-fact-maintenance' }
  ] }]
}

function sourceForPage(page: string): string {
  return Object.entries(pageRoutes).find(([, route]) => route === page)?.[0] ?? page
}

// FAQPage 的 question 在此维护，answer 一律取正文「直接回答」块原文，避免结构化数据与页面内容漂移。
const learnFaqQuestions: Record<string, string> = {
  'site/learn/enterprise-ai/implementation.md': '企业 AI 怎么落地？',
  'site/learn/enterprise-ai/minimum-closed-loop.md': '企业 AI 最小闭环怎么设计？',
  'site/learn/enterprise-ai/roi.md': '企业 AI ROI 怎么算才不算“假账”？',
  'site/learn/ai-agent/governance.md': '企业 AI Agent 如何治理？',
  'site/learn/ai-agent/workflow-vs-agent.md': 'AI Agent 和 AI 工作流有什么区别？什么时候才需要 Agent？',
  'site/learn/ai-reliability/output-quality.md': 'AI 输出不稳定怎么办？',
  'site/learn/ai-reliability/knowledge-base.md': '企业 AI 知识库怎么建设？为什么把文档全丢进 RAG 不够？',
  'site/learn/ai-reliability/evaluation.md': 'AI 效果怎么评测？'
}

function directAnswer(source: string): string | undefined {
  let raw: string
  try { raw = readFileSync(path.join(ROOT, source), 'utf8') } catch { return undefined }
  const match = raw.match(/^>\s*\*\*直接回答\*\*[：:]\s*(.+)$/m)
  if (!match) return undefined
  return match[1]
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

const learnFaqAnswers: Record<string, { q: string; a: string }> = {}
for (const [source, q] of Object.entries(learnFaqQuestions)) {
  const a = directAnswer(source)
  if (a) learnFaqAnswers[source] = { q, a }
}

// ---- 结构化数据的单一来源辅助：直接从正文/路由派生，避免另维护一份清单 ----
const sourceCache = new Map<string, string>()
function readSource(source: string): string {
  if (!sourceCache.has(source)) {
    let content = ''
    try { content = readFileSync(path.join(ROOT, source), 'utf8') } catch { /* 源文件缺失时留空 */ }
    sourceCache.set(source, content)
  }
  return sourceCache.get(source)!
}
const stripInline = (text: string) => text
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/\*\*([^*]+)\*\*/g, '$1')
  .replace(/`([^`]+)`/g, '$1')
  .replace(/\s+/g, ' ')
  .trim()
// 与 VitePress 标题锚点规则一致：小写、空白与西文标点折叠为连字符，保留中文顿号。
const slugifyHeading = (text: string) => text.trim().toLowerCase()
  .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/：（）【】《》，。；！？—…]/g, '-')
  .replace(/[^\p{L}\p{N}、-]/gu, '-')
  .replace(/-+/g, '-')
  .replace(/^-+|-+$/g, '')

const GLOSSARY_SOURCE = 'book/appendices/app-f-glossary.md'
const APPENDIX_A_SOURCE = 'book/appendices/app-a-templates.md'
const APPENDIX_A_ROUTE = routeForSource(APPENDIX_A_SOURCE)
const IMPLEMENTATION_SOURCE = 'site/learn/enterprise-ai/implementation.md'
// TechArticle 只用于确实讨论工程、数据、评测或安全控制的页面；战略与组织章节仍保留 Article。
const TECH_ARTICLE_SOURCES = new Set([
  'book/chapters/ch04-from-generation-to-reproducible-workflows.md',
  'book/chapters/ch05-data-knowledge-and-context.md',
  'book/chapters/ch09-agent-and-automation-governance.md',
  'book/chapters/ch10-rag-finetuning-and-multimodal.md',
  'book/chapters/ch11-value-and-evaluation.md',
  'book/chapters/ch14-ai-dependency-and-resilience.md',
  'book/chapters/ch15-security-and-compliance.md',
  'book/chapters/ch16-public-cases-and-teaching-scenarios.md',
  APPENDIX_A_SOURCE,
  'book/appendices/app-b-metrics.md',
  'book/appendices/app-c-tools.md',
  'book/appendices/app-g-failure-casebook.md',
  'site/learn/ai-agent/governance.md',
  'site/learn/ai-agent/workflow-vs-agent.md',
  'site/learn/ai-reliability/evaluation.md',
  'site/learn/ai-reliability/knowledge-base.md'
])

function chapterParts() {
  return Object.keys(pageRoutes)
    .filter((source) => /^book\/frontmatter\/ai-strategy-and-alignment\.md$|^book\/chapters\/ch(0[1-9]|1[0-6])-.*\.md$|^book\/chapters\/afterword\.md$/.test(source))
    .map((source) => ({
      '@type': 'Chapter',
      name: pageMeta[source]?.title ?? source,
      url: `${SITE_URL}${routeForSource(source)}`
    }))
}

function glossaryTerms() {
  const lines = readSource(GLOSSARY_SOURCE).split('\n')
  const terms: Array<{ name: string; description: string }> = []
  for (let i = 0; i < lines.length; i++) {
    const heading = lines[i].match(/^### (.+)$/)
    if (!heading) continue
    const name = heading[1].trim()
    let description = ''
    for (let j = i + 1; j < lines.length; j++) {
      const line = lines[j].trim()
      if (line.startsWith('#')) break
      if (!line || line.startsWith('|') || line.startsWith('>') || line.startsWith('-') || line.startsWith('<')) continue
      description = stripInline(line)
      break
    }
    if (description) terms.push({ name, description })
  }
  return terms
}

function templateIndex() {
  return readSource(APPENDIX_A_SOURCE).split('\n')
    .map((line) => line.match(/^## (\d+)\. (.+)$/))
    .filter((match): match is RegExpMatchArray => Boolean(match) && Number(match[1]) >= 1)
    .map((match) => ({ n: Number(match[1]), name: match[2].trim() }))
    .sort((a, b) => a.n - b.n)
}

// 只把正文中实际存在的五步操作声明为 HowTo；步骤名与首段说明直接取自可见正文。
function implementationSteps() {
  const steps: Array<{ name: string; text: string; url: string }> = []
  let current: { name: string; text: string; url: string } | undefined
  for (const line of readSource(IMPLEMENTATION_SOURCE).split('\n')) {
    const heading = line.match(/^## [一二三四五]、(.+)$/)
    if (heading) {
      const fullHeading = line.replace(/^## /, '').trim()
      current = {
        name: heading[1].trim(),
        text: '',
        url: `${SITE_URL}${routeForSource(IMPLEMENTATION_SOURCE)}#${slugifyHeading(fullHeading)}`
      }
      steps.push(current)
      continue
    }
    if (/^## /.test(line)) current = undefined
    const text = line.trim()
    if (current && !current.text && text && !/^[#>\-*]/.test(text)) current.text = stripInline(text)
  }
  return steps
}

function buildBreadcrumb(source: string, title: string, canonicalUrl: string) {
  const items = [{ '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL }]
  if (canonicalUrl === `${SITE_URL}/`) return items
  const route = routeForSource(source)
  if (route.startsWith('/handbook/')) {
    items.push({ '@type': 'ListItem', position: 2, name: '手册正文', item: `${SITE_URL}/handbook/preface` })
  } else if (route.startsWith('/appendices/')) {
    items.push({ '@type': 'ListItem', position: 2, name: '附录与模板', item: `${SITE_URL}/templates` })
  } else if (route.startsWith('/learn/enterprise-ai/')) {
    items.push({ '@type': 'ListItem', position: 2, name: '企业 AI 落地指南', item: `${SITE_URL}/learn/enterprise-ai/` })
  } else if (route.startsWith('/learn/ai-agent/')) {
    items.push({ '@type': 'ListItem', position: 2, name: '企业 AI Agent 落地指南', item: `${SITE_URL}/learn/ai-agent/` })
  } else if (route.startsWith('/learn/ai-reliability/')) {
    items.push({ '@type': 'ListItem', position: 2, name: 'AI 输出质量与稳定产出指南', item: `${SITE_URL}/learn/ai-reliability/` })
  } else if (route.startsWith('/cases/')) {
    items.push({ '@type': 'ListItem', position: 2, name: '企业 AI 落地案例库', item: `${SITE_URL}/cases/` })
  }
  // 当前页与分组入口同址时（如 handbook/preface），不重复追加自身，改由分组项承载当前页标题。
  const existing = items.findIndex((item) => item.item === canonicalUrl)
  if (existing >= 0) {
    items[existing] = { ...items[existing], name: title }
    return items
  }
  items.push({ '@type': 'ListItem', position: items.length + 1, name: title, item: canonicalUrl })
  return items
}

export default defineConfig({
  lang: 'zh-Hans',
  title: '企业 AI 落地实战手册',
  titleTemplate: ':title｜企业 AI 落地实战手册',
  appearance: false,
  base: BASE,
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: [
    'README.md',
    'LICENSE',
    '.github/**',
    '.handbook/**',
    '.workbuddy/**',
    '.pnpm-store/**',
    'tools/**',
    'schemas/**',
    'validation/**',
    'node_modules/**',
  ],
  rewrites: pageRoutes,
  ignoreDeadLinks: [(url: string) => {
    let normalized = url.replace(/^\.?\//, '').split(/[?#]/)[0].replace(/\/$/, '')
    try { normalized = decodeURIComponent(normalized) } catch { /* 保留原值 */ }
    return knownLinkPaths.has(normalized)
  }],
  head: [
    ['meta', { name: 'author', content: 'Jace' }],
    ['meta', { name: 'application-name', content: '企业 AI 落地实战手册' }],
    ['meta', { name: 'theme-color', content: '#F6F5F0' }],
    ['meta', { name: 'color-scheme', content: 'light' }],
    ['link', { rel: 'icon', href: assetUrl('brand-mark.svg'), type: 'image/svg+xml' }],
    ['link', { rel: 'icon', href: assetUrl('favicon.ico'), sizes: 'any' }],
    ['link', { rel: 'apple-touch-icon', href: assetUrl('apple-touch-icon.png'), sizes: '180x180' }],
    ['link', { rel: 'manifest', href: assetUrl('site.webmanifest') }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: '企业 AI 落地实战手册更新', href: assetUrl('feed.xml') }],
    ['link', { rel: 'preconnect', href: 'https://www.googletagmanager.com' }],
    ['script', { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-13K05JQ5Z9' }],
    ['script', {}, "window.dataLayer = window.dataLayer || []; window.gtag = window.gtag || function(){window.dataLayer.push(arguments)}; window.gtag('js', new Date()); window.gtag('config', 'G-13K05JQ5Z9', { send_page_view: false });"]
  ],
  sitemap: {
    hostname: SITE_URL,
    lastmodDateOnly: true,
    transformItems: (items) => items
      .filter((item) => new URL(item.url, SITE_URL).pathname !== '/404')
      .map((item) => {
        const path = new URL(item.url, SITE_URL).pathname
        return {
          ...item,
          changefreq: path === '/' || path.startsWith('/updates') ? 'weekly' : 'monthly',
          priority: path === '/' ? 1 : path.startsWith('/handbook/') ? 0.9 : 0.7
        }
      })
  },
  transformPageData(pageData) {
    // rewrites 之后 relativePath 是重写路由，filePath 才是 pageMeta 使用的源码路径。
    const meta = pageMeta[pageData.filePath] ?? pageMeta[pageData.relativePath]
    if (!meta) return pageData
    pageData.title = meta.title
    pageData.description = meta.description
    pageData.frontmatter = { ...pageData.frontmatter, title: meta.title, description: meta.description }
    return pageData
  },
  transformHead(context) {
    if (context.page === '404.md') return [['meta', { name: 'robots', content: 'noindex, nofollow' }]]
    const source = sourceForPage(context.page)
    const meta = pageMeta[source]
    const canonical = new URL(routeForSource(source), SITE_URL).toString()
    const canonicalUrl = source.endsWith('/index.md') && !canonical.endsWith('/') ? `${canonical}/` : canonical
    const isHome = canonicalUrl === `${SITE_URL}/`
    const isAbout = canonicalUrl === `${SITE_URL}/about`
    const rawTitle = isHome ? (context.title ?? '企业 AI 落地实战手册') : meta?.title ?? context.title
    const title = isHome ? rawTitle : rawTitle.replace(/｜企业 AI 落地实战手册$/, '')
    const description = meta?.description ?? context.description ?? DEFAULT_DESCRIPTION
    const lastUpdated = context.pageData.lastUpdated ? new Date(context.pageData.lastUpdated).toISOString() : undefined
    // 没有逐页可靠的首次发布日期，宁可不声明 datePublished，只保留可核验的 dateModified。
    const breadcrumb = buildBreadcrumb(source, title, canonicalUrl)
    const og = ogFor(source)
    const faqEntry = learnFaqAnswers[source]
    const schema = isHome
      ? { '@context': 'https://schema.org', '@graph': [
        { '@type': 'WebSite', '@id': WEBSITE_ID, name: '企业 AI 落地实战手册', alternateName: ['企业AI落地实战手册', '企业 AI 实施指南'], url: SITE_URL, inLanguage: 'zh-Hans', description: DEFAULT_DESCRIPTION, publisher: { '@id': PUBLISHER_ID } },
        { '@type': 'Organization', '@id': PUBLISHER_ID, name: 'SANAGE', url: 'https://sanage.xyz/' },
        { '@type': 'Person', '@id': AUTHOR_ID, name: 'Jace', url: AUTHOR_URL, sameAs: REPOSITORY_URL },
        { '@type': 'Book', '@id': BOOK_ID, name: '企业 AI 落地实战手册', alternateName: ['企业AI落地实战手册', '企业 AI 落地指南', '企业 AI 实施指南'], version: '3.0.0', inLanguage: 'zh-Hans', author: { '@id': AUTHOR_ID }, publisher: { '@id': PUBLISHER_ID }, license: 'https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans', url: canonicalUrl, isPartOf: { '@id': WEBSITE_ID }, sameAs: REPOSITORY_URL, image: og.image, description: DEFAULT_DESCRIPTION, hasPart: chapterParts() }
      ] }
      : isAbout
        ? { '@context': 'https://schema.org', '@graph': [
          { '@type': 'ProfilePage', name: title, description, inLanguage: 'zh-Hans', url: canonicalUrl, mainEntity: { '@type': 'Person', '@id': AUTHOR_ID, name: 'Jace', url: canonicalUrl, description, email: 'jacejacejia@gmail.com', knowsAbout: ['企业 AI 落地', 'AI Agent 治理', 'AI 评测', 'AI 工作流', '上下文工程'], sameAs: REPOSITORY_URL } },
          { '@type': 'BreadcrumbList', itemListElement: breadcrumb }
        ] }
        : { '@context': 'https://schema.org', '@graph': [
          { '@type': TECH_ARTICLE_SOURCES.has(source) ? 'TechArticle' : 'Article', '@id': `${canonicalUrl}#article`, headline: title, description, inLanguage: 'zh-Hans', url: canonicalUrl, mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl }, image: og.image, ...(lastUpdated ? { dateModified: lastUpdated } : {}), author: { '@type': 'Person', '@id': AUTHOR_ID, name: 'Jace', url: AUTHOR_URL, sameAs: REPOSITORY_URL }, publisher: PUBLISHER, isPartOf: { '@id': BOOK_ID },
            ...(source === GLOSSARY_SOURCE ? {
              about: { '@id': `${canonicalUrl}#glossary` }
            } : {}) },
          ...(source === GLOSSARY_SOURCE ? [{
            '@type': 'DefinedTermSet',
            '@id': `${canonicalUrl}#glossary`,
            name: '企业 AI 落地与治理术语表',
            description,
            inLanguage: 'zh-Hans',
            url: canonicalUrl,
            hasDefinedTerm: glossaryTerms().map((term) => ({
              '@type': 'DefinedTerm',
              name: term.name,
              description: term.description,
              inDefinedTermSet: { '@id': `${canonicalUrl}#glossary` },
              url: `${canonicalUrl}#${slugifyHeading(term.name)}`
            }))
          }] : []),
          ...(source === APPENDIX_A_SOURCE || source === 'site/templates.md' ? [{
            '@type': 'ItemList',
            '@id': `${SITE_URL}${APPENDIX_A_ROUTE}#templates`,
            name: '附录 A：55 节可直接复用的清单与模板索引',
            numberOfItems: templateIndex().length,
            itemListElement: templateIndex().map((tpl) => ({
              '@type': 'ListItem',
              position: tpl.n,
              name: tpl.name,
              url: `${SITE_URL}${APPENDIX_A_ROUTE}#tpl-${tpl.n}`
            }))
          }] : []),
          ...(source === IMPLEMENTATION_SOURCE ? [{
            '@type': 'HowTo',
            '@id': `${canonicalUrl}#howto`,
            name: title,
            description,
            inLanguage: 'zh-Hans',
            step: implementationSteps().map((step, index) => ({
              '@type': 'HowToStep',
              position: index + 1,
              name: step.name,
              text: step.text,
              url: step.url
            }))
          }] : []),
          ...(faqEntry ? [{
            '@type': 'FAQPage',
            mainEntity: [{ '@type': 'Question', name: faqEntry.q, acceptedAnswer: { '@type': 'Answer', text: faqEntry.a } }]
          }] : []),
          { '@type': 'BreadcrumbList', itemListElement: breadcrumb }
        ] }
    return [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { name: 'description', content: description }],
      ['meta', { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' }],
      ['meta', { property: 'og:type', content: isHome ? 'website' : 'article' }],
      ['meta', { property: 'og:locale', content: 'zh_CN' }],
      ['meta', { property: 'og:site_name', content: '企业 AI 落地实战手册' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:image', content: og.image }],
      ['meta', { property: 'og:image:secure_url', content: og.image }],
      ['meta', { property: 'og:image:type', content: 'image/png' }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],
      ['meta', { property: 'og:image:alt', content: og.alt }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
      ['meta', { name: 'twitter:image', content: og.image }],
      ['meta', { name: 'twitter:image:alt', content: og.alt }],
      ...(!isHome && lastUpdated ? [['meta', { property: 'article:modified_time', content: lastUpdated }]] : []),
      ['script', { type: 'application/ld+json' }, JSON.stringify(schema)]
    ]
  },
  markdown: {
    lineNumbers: false,
    config(markdown) {
      const fallbackRender = (tokens, index, options, _env, self) => self.renderToken(tokens, index, options)
      const defaultLinkRender = markdown.renderer.rules.link_open ?? fallbackRender

      // VitePress 会把相对 .md 链接按源码路径渲染成相对 URL，但本站通过 pageRoutes 把源码重写为英文路由；
      // 这里统一把可解析的 .md 链接重写为真实路由，避免正文链接指向不存在的源码路径。
      const resolveSourcePath = (envRelativePath: string, rawTarget: string): string | null => {
        let target = rawTarget
        try { target = decodeURIComponent(rawTarget) } catch { /* 保留原值 */ }
        const clean = target.split('#')[0].split('?')[0]
        if (!clean.endsWith('.md')) return null
        const sourcePath = sourceByRewritten.get(envRelativePath) ?? envRelativePath
        const base = path.posix.dirname(sourcePath)
        const resolved = clean.startsWith('/')
          ? clean.replace(/^\//, '')
          : path.posix.normalize(path.posix.join(base, clean))
        return resolved
      }

      markdown.renderer.rules.link_open = (tokens, index, options, env, self) => {
        const href = tokens[index].attrGet('href')
        if (href && env?.relativePath) {
          const resolved = resolveSourcePath(env.relativePath as string, href)
          if (resolved && pageRoutes[resolved]) {
            const hash = href.includes('#') ? `#${href.split('#').slice(1).join('#')}` : ''
            tokens[index].attrSet('href', `${routeForSource(resolved)}${hash}`)
          }
        }
        return defaultLinkRender(tokens, index, options, env, self)
      }
    }
  },
  themeConfig: {
    logo: { src: '/brand-mark.svg', alt: '企业 AI 落地实战手册 品牌标识' },
    siteTitle: '企业 AI 落地实战手册',
    nav: [
      { text: '从问题开始', link: '/start' },
      { text: '手册', link: '/handbook/preface', activeMatch: '^/handbook/' },
      { text: '模板', link: '/templates', activeMatch: '^/appendices/|^/templates' },
      { text: '案例', link: '/cases/', activeMatch: '^/cases/|^/evidence/|^/facts/' },
      { text: '专题', link: '/learn/enterprise-ai', activeMatch: '^/learn/' },
      { text: '更多', items: [
        { text: '角色化快速开始', link: '/quickstart' },
        { text: '轻量启动', link: '/lightweight-start' },
        { text: '高管执行摘要', link: '/executive-summary' },
        { text: '版本更新', link: '/updates' },
        { text: '关于作者', link: '/about' },
        { text: '下载 PDF', link: '/download' }
      ] }
    ],
    sidebar,
    outline: { level: 2, label: '本页索引' },
    search: { provider: 'local', options: { detailedView: true } },
    socialLinks: [{ icon: 'github', link: REPOSITORY_URL }],
    editLink: { pattern: `${REPOSITORY_URL}/edit/main/:path`, text: '在 GitHub 中建议修订' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdated: { text: '最近更新' },
    footer: { message: '书稿内容采用 CC BY-NC 4.0 许可，商业用途请先获得授权；代码与脚本采用 MIT 许可。', copyright: 'Copyright © 2026 Jace · betta-labs' },
    externalLinkIcon: true
  }
})
