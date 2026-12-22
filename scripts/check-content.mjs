/**
 * 运行手册档案馆：构建前守住内容真源，阻止失效的本地Markdown链接进入阅读站。
 * P0 一致性断言已迁到 scripts/content-rules.mjs（纯数据规则表），本文件只负责求值。
 */
import { access, readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { p0Sources as p0SourceFiles, p0ContentRules } from './content-rules.mjs'
import { checkTemplateMeta } from './apply-template-meta.mjs'
import { checkSchemas } from './check-schemas.mjs'
import { checkValidation } from './check-validation.mjs'

const ROOT = process.cwd()
const EXCLUDED_DIRECTORIES = new Set(['.git', '.github', '.handbook', '.vitepress', 'node_modules', 'public', 'scripts', 'schemas', 'validation', '.ropeproject', '.workbuddy', '.pnpm-store'])
const EXCLUDED_FILES = new Set(['README.md', 'index.md', 'start.md', 'templates.md', 'cases.md', 'download.md', 'updates.md'])
const markdownLink = /!?\[[^\]]*]\(([^)\s]+)(?:\s+['"][^'"]*['"])?\)/g

async function findMarkdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!EXCLUDED_DIRECTORIES.has(entry.name)) files.push(...(await findMarkdownFiles(path.join(directory, entry.name))))
      continue
    }
    const relative = path.relative(ROOT, path.join(directory, entry.name))
    if (entry.isFile() && entry.name.endsWith('.md') && !EXCLUDED_FILES.has(relative)) files.push(path.join(directory, entry.name))
  }
  return files
}

const isExternal = (target) => /^(https?:|mailto:|tel:|#|data:)/i.test(target)
const exists = async (candidate) => access(candidate).then(() => true).catch(() => false)
const files = await findMarkdownFiles(ROOT)
const errors = []

for (const file of files) {
  const content = await readFile(file, 'utf8')
  const fileDir = path.dirname(file)
  const baseDirs = [fileDir]
  // VitePress 按重写后的路由目录解析相对链接：根级章节/附录源文件分别映射到 handbook/ 与 appendices/，
  // 因此来自这些文件的 "../" 链接需要按重写目录解析才能命中根级目标文件。
  if (fileDir === ROOT) baseDirs.push(path.join(ROOT, 'handbook'), path.join(ROOT, 'appendices'))
  for (const match of content.matchAll(markdownLink)) {
    const rawTarget = decodeURIComponent(match[1])
    if (isExternal(rawTarget)) continue
    const target = rawTarget.split('#')[0].split('?')[0]
    if (!target) continue
    let found = false
    // 站内绝对路径（以 / 开头）按仓库根目录解析，与 VitePress 路由写法一致
    const searchBases = target.startsWith('/') ? [path.join(ROOT, target.slice(1))] : baseDirs.map((baseDir) => path.resolve(baseDir, target))
    for (const absoluteTarget of searchBases) {
      const candidates = path.extname(absoluteTarget) ? [absoluteTarget] : [absoluteTarget, `${absoluteTarget}.md`, path.join(absoluteTarget, 'README.md')]
      if ((await Promise.all(candidates.map(exists))).some(Boolean)) {
        found = true
        break
      }
    }
    if (!found) errors.push(`${path.relative(ROOT, file)} → ${rawTarget}`)
  }

  // 表格列数一致性：表头/分隔行/数据行列数不一致时，渲染器会按普通文本输出整张表而不是表格。
  const contentLines = content.split('\n')
  let inFence = false
  for (let i = 0; i < contentLines.length; i++) {
    const line = contentLines[i]
    if (line.trimStart().startsWith('```')) { inFence = !inFence; continue }
    if (inFence) continue
    const isRow = (l) => l.trimStart().startsWith('|') && l.trimEnd().endsWith('|')
    if (!isRow(line)) continue
    const columnsOf = (l) => l.trim().replace(/\\\|/g, '·').split('|').length - 2
    const table = []
    let j = i
    for (; j < contentLines.length && isRow(contentLines[j]); j++) table.push({ line: j + 1, columns: columnsOf(contentLines[j]) })
    if (table.length >= 2) {
      const expected = table[0].columns
      for (const row of table.slice(1)) {
        if (row.columns !== expected) errors.push(`${path.relative(ROOT, file)} 第${row.line}行：表格列数（${row.columns}）与表头（${expected}）不一致，将无法渲染为表格`)
      }
    }
    i = j - 1
  }
}

// —— P0 一致性门禁：规则表驱动（scripts/content-rules.mjs）——
const argv = process.argv.slice(2)
const listRules = argv.includes('--list-rules')
const layerArg = argv.find((arg) => arg.startsWith('--layer='))?.slice('--layer='.length)
const validLayers = new Set(['contract', 'wording', 'structure'])
const ruleModes = new Set(['include', 'exclude', 'regex', 'line'])

// 规则表自检：id 唯一、source 存在、mode 合法、正则可编译，避免迁移后出现"静默失效"的规则。
{
  const seen = new Set()
  for (const rule of p0ContentRules) {
    if (!rule.id || seen.has(rule.id)) errors.push(`规则表：规则 id 缺失或重复（${rule.id}）`)
    seen.add(rule.id)
    if (!validLayers.has(rule.layer)) errors.push(`规则表 ${rule.id}：layer 非法（${rule.layer}）`)
    if (!rule.message) errors.push(`规则表 ${rule.id}：缺少 message`)
    if (!Array.isArray(rule.checks) || !rule.checks.length) errors.push(`规则表 ${rule.id}：缺少 checks`)
    for (const check of rule.checks ?? []) {
      if (!(check.source in p0SourceFiles)) errors.push(`规则表 ${rule.id}：未知 source「${check.source}」`)
      if (!ruleModes.has(check.mode)) errors.push(`规则表 ${rule.id}：未知 mode「${check.mode}」`)
      if (!Array.isArray(check.values) || !check.values.length) errors.push(`规则表 ${rule.id}：values 为空`)
      if (check.mode === 'line' && check.values?.length !== 2) errors.push(`规则表 ${rule.id}：line 模式必须且只能有两个 value`)
      if (check.mode === 'regex') {
        for (const value of check.values ?? []) {
          try { new RegExp(value) } catch { errors.push(`规则表 ${rule.id}：正则无法编译「${value}」`) }
        }
      }
    }
  }
}

if (layerArg && !validLayers.has(layerArg)) {
  console.error(`未知规则层「${layerArg}」，可选：${[...validLayers].join(' / ')}`)
  process.exit(1)
}

if (listRules) {
  const ruleErrors = errors.filter((error) => error.startsWith('规则表'))
  if (ruleErrors.length) {
    console.error('规则表自检失败：')
    for (const error of ruleErrors) console.error(`- ${error}`)
    process.exit(1)
  }
  const counts = [...validLayers].map((layer) => `${layer} ${p0ContentRules.filter((rule) => rule.layer === layer).length} 条`).join(' / ')
  console.log(`P0 规则表：共 ${p0ContentRules.length} 条（${counts}）`)
  for (const rule of p0ContentRules) console.log(`${rule.id}\t${rule.layer}\t${[...new Set(rule.checks.map((check) => check.source))].join(',')}\t${rule.message}`)
  process.exit(0)
}

const sourcePaths = Object.fromEntries(Object.entries(p0SourceFiles).map(([label, relative]) => [label, path.join(ROOT, relative)]))
for (const [label, source] of Object.entries(sourcePaths)) {
  if (!(await exists(source))) errors.push(`P0 一致性资产缺失：${label} → ${path.relative(ROOT, source)}`)
}

const activeRules = layerArg ? p0ContentRules.filter((rule) => rule.layer === layerArg) : p0ContentRules

if (!errors.length) {
  const sources = Object.fromEntries(await Promise.all(Object.entries(sourcePaths).map(async ([label, source]) => [label, await readFile(source, 'utf8')])))

  for (const rule of activeRules) {
    const failures = []
    for (const check of rule.checks) {
      const text = sources[check.source]
      if (check.mode === 'line') {
        const row = text.split('\n').find((line) => line.includes(check.values[0]))
        if (!row?.includes(check.values[1])) failures.push(`${check.source}：含「${check.values[0]}」的行未同时包含「${check.values[1]}」`)
        continue
      }
      for (const value of check.values) {
        switch (check.mode) {
          case 'include':
            if (!text.includes(value)) failures.push(`${check.source} 缺少「${value}」`)
            break
          case 'exclude':
            if (text.includes(value)) failures.push(`${check.source} 出现禁用表述「${value}」`)
            break
          case 'regex':
            if (!new RegExp(value).test(text)) failures.push(`${check.source} 未匹配 /${value}/`)
            break
        }
      }
    }
    if (failures.length) errors.push(`[${rule.id}] ${rule.message}（${failures.join('；')}）`)
  }

  // 语义锚点从正文与模板页动态提取，再回到附录 A 校验目标，不适合写死在规则表里。
  const assetAnchors = [...new Set([...sources.appendix.matchAll(/#(asset-[a-z0-9-]+)/g), ...sources.templates.matchAll(/#(asset-[a-z0-9-]+)/g)].map((match) => match[1]))]
  for (const anchor of assetAnchors) {
    if (!sources.appendix.includes(`<a id="${anchor}"></a>`)) errors.push(`附录A：语义锚点“#${anchor}”缺少对应目标`)
  }
}

// —— 出版级体例门禁：章末体例、标题层级、章题与 README 目录对齐 ——
{
  const readmeSource = await readFile(path.join(ROOT, 'README.md'), 'utf8')
  const chapterFilePattern = /^\d{2}-(?:第\d+章|开篇)-.*\.md$/
  const chapterFiles = (await readdir(ROOT)).filter((name) => chapterFilePattern.test(name)).sort()
  // PRD 第 8 节贯穿案例演进线：以下 12 章在章首各有一个约 150 字的教学情景，权威叙事仍在第 16 章
  const caseStudyFiles = new Set([
    '01-第1章-企业AI为什么难以稳定产出.md',
    '03-第3章-认知校准：AI的真实能力边界.md',
    '04-第4章-从单次生成到可复现工作流.md',
    '05-第5章-数据与知识：稳定产出的地基.md',
    '06-第6章-场景落地：最小闭环设计.md',
    '08-第8章-从1到N：多场景扩展与优先级管理.md',
    '09-第9章-Agent与自动化：决策框架与治理要点.md',
    '11-第11章-价值评估与评测体系：如何算清AI的账.md',
    '12-第12章-治理与组织协同.md',
    '13-第13章-人机协同与组织生产方式.md',
    '14-第14章-AI依赖与组织韧性.md',
    '15-第15章-安全与合规.md',
  ])
  const headingByFile = new Map()
  for (const name of chapterFiles) {
    const source = await readFile(path.join(ROOT, name), 'utf8')
    const headings = []
    let inFence = false
    source.split('\n').forEach((line, index) => {
      if (line.trimStart().startsWith('```')) { inFence = !inFence; return }
      if (inFence) return
      const match = /^(#{1,4})\s+(.+?)\s*$/.exec(line)
      if (match) headings.push({ level: match[1].length, text: match[2].trim(), line: index + 1 })
    })
    for (let i = 1; i < headings.length; i++) {
      if (headings[i].level - headings[i - 1].level > 1) {
        errors.push(`${name} 第${headings[i].line}行：标题层级从 H${headings[i - 1].level} 直接跳到 H${headings[i].level}，会破坏目录层级`)
      }
    }
    const levelTwo = headings.filter((heading) => heading.level === 2).map((heading) => heading.text)
    const checklistIndex = levelTwo.indexOf('本章行动清单')
    const summaryIndex = levelTwo.indexOf('本章小结')
    if (checklistIndex === -1 || summaryIndex === -1 || checklistIndex > summaryIndex) {
      errors.push(`${name}：章末必须按顺序包含“## 本章行动清单”与“## 本章小结”`)
    } else {
      const trailing = levelTwo.slice(summaryIndex + 1).filter((text) => text !== '参考资料')
      if (trailing.length) errors.push(`${name}：本章小结之后只允许出现“参考资料”，当前还有：${trailing.join('、')}`)
    }
    // 精简章首体例：本章解决什么问题 → 先看答案（承载唯一核心结论）→ 三件事 → 正文首节；延伸资产放在章末
    const sourceLines = source.split('\n')
    const answerHeading = headings.find((heading) => heading.level === 2 && /^先看答案|^先看绿灯/.test(heading.text))
    const bodyAfterAnswer = headings.find((heading) => heading.level === 2 && answerHeading && heading.line > answerHeading.line)?.line ?? Infinity
    const problemLine = sourceLines.findIndex((line) => line.startsWith('> **本章解决什么问题**：')) + 1
    const threeLine = sourceLines.findIndex((line) => line.includes('读完本章，你应能完成三件事')) + 1
    const assetLine = sourceLines.findIndex((line) => line.startsWith('**延伸资产：**')) + 1
    if (!answerHeading) errors.push(`${name}：章首必须有“## 先看答案”（或“先看绿灯”）块`)
    if (!name.includes('开篇')) {
      if (problemLine === 0) errors.push(`${name}：章首必须有“> **本章解决什么问题**：”块（2–3 句，含本章产出与暂停边界）`)
      else if (answerHeading && problemLine > answerHeading.line) errors.push(`${name}：“本章解决什么问题”应位于“先看答案”之前`)
    }
    // 旧模块不得回潮：路标、十分钟练习、本章职责、本章回答、章首资产入口、本章不要求三件事、章末重复的本章验收
    for (const stale of ['> **本章路标**：', '> **十分钟练习**：', '> **本章职责**：', '**本章回答：**', '**本章资产入口：**', '本章不要求你做三件事', '## 本章验收']) {
      if (source.includes(stale)) errors.push(`${name}：精简后不得再出现旧模块「${stale}」`)
    }
    if (threeLine === 0) errors.push(`${name}：章首必须说明“读完本章，你应能完成三件事”`)
    if (assetLine === 0) {
      errors.push(`${name}：章末必须给出“**延伸资产：**”`)
    } else {
      const summaryLine = sourceLines.findIndex((line) => line.startsWith('## 本章小结')) + 1
      if (summaryLine && assetLine < summaryLine) errors.push(`${name}：“**延伸资产：**”应位于“## 本章小结”之后`)
      if ((sourceLines[assetLine - 2] ?? '').trim() !== '') errors.push(`${name}：“**延伸资产：**”前必须留一个空行，否则会与上一段合并渲染`)
    }
    if (answerHeading && threeLine) {
      const inOrder = answerHeading.line < threeLine && threeLine < bodyAfterAnswer
      if (!inOrder) errors.push(`${name}：章首体例顺序应为 先看答案 → 三件事 → 正文首节`)
    }
    // 行动清单统一用复选框，避免同一体例出现两套格式
    const actionHeading = headings.find((heading) => heading.level === 2 && heading.text === '本章行动清单')
    if (actionHeading) {
      const nextHeading = headings.find((heading) => heading.level === 2 && heading.line > actionHeading.line)
      const block = sourceLines.slice(actionHeading.line, (nextHeading?.line ?? sourceLines.length + 1) - 1).join('\n')
      const boxes = (block.match(/^- \[ \]/gm) ?? []).length
      if (boxes < 3) errors.push(`${name}：本章行动清单应使用“- [ ]”复选框且不少于 3 条，当前 ${boxes} 条`)
    }
    if (caseStudyFiles.has(name)) {
      const caseLine = sourceLines.findIndex((line) => line.startsWith('> **贯穿案例 · 教学情景（非企业事实）**')) + 1
      if (caseLine === 0) {
        errors.push(`${name}：章首必须有标注为“教学情景（非企业事实）”的贯穿案例块`)
      } else {
        if (!sourceLines[caseLine - 1].includes('UC-PROD-001')) errors.push(`${name}：贯穿案例必须写明用例编号 UC-PROD-001`)
        if (threeLine && !(threeLine < caseLine && caseLine < bodyAfterAnswer)) {
          errors.push(`${name}：贯穿案例应位于“读完本章，你应能完成三件事”之后、正文首节之前`)
        }
      }
    }
    // PRD 第 9 节：每个正文单元都要有“典型错误或反例”要素，形式为错误/误区小节或行内“常见错误：”标记
    const errorHeading = headings.some((heading) => /(误区|误读|误诊|空转|反例|常见错误|常见失败点|失败的情景)/.test(heading.text))
    const errorInline = sourceLines.some((line) => /常见错误[：:]|常见误区/.test(line))
    if (!errorHeading && !errorInline) {
      errors.push(`${name}：缺少“典型错误或反例”要素（错误/误区小节标题，或行内“常见错误：/常见误区”标记）`)
    }
    headingByFile.set(name, headings.find((heading) => heading.level === 1)?.text ?? '')
  }

  const directoryStart = readmeSource.indexOf('## 目录')
  const directoryEnd = readmeSource.indexOf('\n## ', directoryStart + 1)
  const directory = readmeSource.slice(directoryStart, directoryEnd === -1 ? undefined : directoryEnd)
  for (const match of directory.matchAll(/\[([^\]]+)\]\(([^)]+\.md)\)/g)) {
    const label = match[1].trim()
    if (!/^(第 \d+ 章|附录 [A-G])/.test(label)) continue
    const target = decodeURIComponent(match[2].split('#')[0])
    const heading = headingByFile.get(target)
    if (heading === undefined) continue
    if (label !== heading) errors.push(`README.md：目录条目“${label}”与 ${target} 的 H1“${heading}”不一致`)
  }

  // 章标题单一来源：页面元标题（浏览器标签 / OG / JSON-LD）必须与章节 H1 同源，避免再次漂移
  const pageMetaSource = await readFile(path.join(ROOT, '.vitepress/page-meta.ts'), 'utf8')
  for (const [file, heading] of headingByFile) {
    const match = heading.match(/^第 (\d+) 章 (.+)$/)
    if (!match) continue
    const escaped = file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const entry = pageMetaSource.match(new RegExp(`'${escaped}': \\{ title: '([^']*)'`))
    const expected = `第 ${match[1]} 章：${match[2]}`
    if (!entry) errors.push(`page-meta.ts：缺少 ${file} 的标题条目`)
    else if (entry[1] !== expected) errors.push(`page-meta.ts：${file} 的 title“${entry[1]}”与 H1 不同源，应为“${expected}”`)
  }
}

// —— PRD v3.0 外围页面职责门禁：六类入口、资产口径、专题权威引用、案例维护 ——
{
  const peripheralFiles = {
    home: 'index.md',
    start: 'start.md',
    templates: 'templates.md',
    agentGuide: 'learn/ai-agent/index.md',
    reliabilityGuide: 'learn/ai-reliability/index.md',
    enterpriseGuide: 'learn/enterprise-ai/index.md',
    casesIndex: 'cases/index.md',
    casesGuide: 'cases/guide.md',
  }
  const peripheral = {}
  for (const [key, file] of Object.entries(peripheralFiles)) {
    peripheral[key] = await readFile(path.join(ROOT, file), 'utf8')
  }

  // 1) 首页六类内容职责与默认导航入口
  const sixZones = ['主手册', '阅读导航', '专题指南', '执行资产', '案例与证据', '版本与维护']
  // 职责表允许 Markdown 表格或带 data-label 的 HTML 表格（窄屏卡片化），两种写法都要求六个区域齐全。
  const missingZones = sixZones.filter((zone) => !peripheral.home.includes(`| ${zone} |`) && !peripheral.home.includes(`<strong>${zone}</strong>`))
  if (missingZones.length || !peripheral.home.includes('默认入口：从问题开始')) {
    errors.push(`index.md：必须给出六类内容职责表并标明默认入口；缺失：${missingZones.join('、') || '默认入口标记'}`)
  }
  if (!peripheral.start.includes('本页是全站默认导航入口')) {
    errors.push('start.md：必须声明其为全站默认导航入口，且只做分流、不重定义方法')
  }

  // 2) 模板总览三层资产口径
  for (const [label, marker] of [['三层资产口径总表', '## 三层资产口径'], ['受控测试启动包', '## 受控测试启动包'], ['全生命周期资产库', '（全生命周期资产库）']]) {
    if (!peripheral.templates.includes(marker)) errors.push(`templates.md：缺少${label}，L0／启动包／全生命周期口径不得退化为单一模板清单`)
  }

  // 3) 专题页必须回链权威章节，且声明只重组结论
  const guideRefs = [
    ['agentGuide', 'AI Agent 专题', ['../../09-第9章', '../../13-第13章', '../../14-第14章', '../../15-第15章']],
    ['reliabilityGuide', '稳定产出专题', ['../../01-第1章', '../../04-第4章', '../../05-第5章', '../../11-第11章', '../../14-第14章']],
  ]
  for (const [key, label, refs] of guideRefs) {
    const missing = refs.filter((ref) => !peripheral[key].includes(ref))
    if (missing.length) errors.push(`${label}：权威章节索引缺少回链 ${missing.join('、')}`)
    if (!peripheral[key].includes('不定义概念')) errors.push(`${label}：必须声明专题只重组结论、不定义概念`)
  }
  if (!peripheral.enterpriseGuide.includes('本专题在全书中的位置') || !peripheral.enterpriseGuide.includes('全书导读')) {
    errors.push('企业 AI 专题：必须保持全书导读定位并给出权威位置对照')
  }

  // 4) 案例库核验状态与证据分类统一口径
  if (!peripheral.casesIndex.includes('## 核验状态与维护责任') || !peripheral.casesIndex.includes('全站只用这四类名称')) {
    errors.push('cases/index.md：必须给出核验状态、维护责任与四类材料的统一口径')
  }
  if (!peripheral.casesGuide.includes('统一口径')) {
    errors.push('cases/guide.md：必须声明全站统一的证据分类与外推边界口径')
  }
}

// —— 概念一致性门禁：冻结表、附录 F 词条、四组边界与章节分工 ——
{
  // 冻结版概念表是本地术语裁决记录（.handbook 不随仓库发布）。存在时校验其裁决完整性；
  // 克隆仓库或 CI 中没有该文件时跳过此段，书稿侧的术语与边界声明由下方断言继续保证。
  const conceptTablePath = path.join(ROOT, '.handbook', '概念权威定义表-冻结版-2026-12-22.md')
  if (await exists(conceptTablePath)) {
    const table = await readFile(conceptTablePath, 'utf8')
    for (const section of ['四组重点边界', '权威定义位置表', '六条待解决问题的裁决', 'C1–C5', '统一使用规则']) {
      if (!table.includes(section)) errors.push(`概念权威定义表冻结版：缺少「${section}」`)
    }
    if (!table.includes('执行方式与约束文档不是同一个概念') || !table.includes('记忆不等于知识') || !table.includes('四种不同的责任')) {
      errors.push('概念权威定义表冻结版：四组重点边界的关键裁决不得删减')
    }
  }

  const glossary = await readFile(path.join(ROOT, '22-附录F-术语表.md'), 'utf8')
  const requiredTerms = [
    '### 六类运行信息', '### 运行状态（Runtime State）', '### 工具结果（Tool Result）',
    '### 持久记忆（Memory）', '### 评测（Evaluation）', '### 审批（Approval）',
    '### 验收（Acceptance）', '### Owner（通用）', '### 恢复（Recovery）',
    '## 六、AI 任务执行的概念关系',
  ]
  const missingTerms = requiredTerms.filter((term) => !glossary.includes(term))
  if (missingTerms.length) errors.push(`附录 F：缺少概念词条或关系图 ${missingTerms.join('、')}`)
  if (!glossary.includes('责任分配工具，不是责任本身') || !glossary.includes('检查表资产')) {
    errors.push('附录 F：RACI 与验证清单的校准句不得回退')
  }
  if (!glossary.includes('不是严格的技术架构图')) {
    errors.push('附录 F：概念关系图必须注明它表达依赖关系、不是技术架构图')
  }

  const bodyChecks = [
    ['04-第4章-从单次生成到可复现工作流.md', '执行方式与约束文档不是同一个概念'],
    ['05-第5章-数据与知识：稳定产出的地基.md', '不再把这六类统称为'],
    ['06-第6章-场景落地：最小闭环设计.md', '四动作不互替'],
    ['09-第9章-Agent与自动化：决策框架与治理要点.md', '本章只解释 Agent 在执行过程中如何使用记忆'],
    ['11-第11章-价值评估与评测体系：如何算清AI的账.md', '本章是评测方法、指标、ROI 与阶段决策的权威位置'],
    ['12-第12章-治理与组织协同.md', '本节只回答治理问题'],
    ['12-第12章-治理与组织协同.md', '维护责任、执行责任、审批权和风险接受权是四种不同的责任'],
    ['13-第13章-人机协同与组织生产方式.md', '责任分离（见第 12 章）'],
    ['14-第14章-AI依赖与组织韧性.md', '三个动作的区别与顺序'],
    ['15-第15章-安全与合规.md', '方法论权威位置'],
  ]
  for (const [file, marker] of bodyChecks) {
    const source = await readFile(path.join(ROOT, file), 'utf8')
    if (!source.includes(marker)) errors.push(`${file}：缺少概念边界或章节分工声明「${marker}」`)
  }
  // 附录 A 55 节模板元数据与 templates.md 主索引必须与 scripts/template-meta.mjs 保持同步
  errors.push(...(await checkTemplateMeta(ROOT)))

  // 机器可读契约：schemas/ 的样例必须通过 schema，附录 A 内嵌样例与映射表必须同源
  errors.push(...(await checkSchemas(ROOT)).errors)

  // 读者验证包：T1–T5 任务卡、场景、观察表与判定表必须齐全
  errors.push(...(await checkValidation(ROOT)).errors)

  // 启动包口径：全站统一为「受控测试启动包」（L0 三项 + 按任务补四项），不允许旧名或「必用」措辞回潮
  const namingFiles = ['17-附录A-可直接复用的清单与模板.md', 'templates.md', 'quickstart.md', 'README.md', 'executive-summary.md', 'lightweight-start.md', 'start.md']
  for (const file of namingFiles) {
    const source = await readFile(path.join(ROOT, file), 'utf8')
    for (const term of ['启动套件', '必用模板', '7 个必用']) {
      if (source.includes(term)) errors.push(`${file}：启动包口径已统一为「受控测试启动包」，不得残留「${term}」`)
    }
  }
  const templatesPage = await readFile(path.join(ROOT, 'templates.md'), 'utf8')
  if (!templatesPage.includes('受控测试启动包：L0 之后按任务补四项') || !templatesPage.includes('L0 三项 + 按任务补四项')) {
    errors.push('templates.md：受控测试启动包的口径（L0 三项 + 按任务补四项）不得删改')
  }

  // PRD 第 8 节：8 类专项案例必须有阅读地图，三个补缺案例（客服知识冲突、工具重复写入、权限与上下文越界）必须在附录 G 成篇
  const casebook = await readFile(path.join(ROOT, '23-附录G-AI-Failure-Casebook.md'), 'utf8')
  const specialCases = ['客服知识冲突', '合同审查', '异常工单调查 Agent', '模型不可用', '工具重复写入', '数据污染', '权限和上下文越界', '暂停、回退和退役']
  const missingSpecial = specialCases.filter((label) => !casebook.includes(`| ${label} |`))
  if (!casebook.includes('## 专项案例地图（8 类清单与本书位置）') || missingSpecial.length) {
    errors.push(`附录 G：缺少 8 类专项案例的阅读地图或清单行；缺失：${missingSpecial.join('、') || '章节标题'}`)
  }
  for (const heading of ['## 案例六：客服知识冲突', '## 案例七：工具重复写入与幂等失效', '## 案例八：权限与上下文越界']) {
    if (!casebook.includes(heading)) errors.push(`附录 G：缺少补缺案例「${heading.replace(/^## /, '')}」`)
  }
}

// 版本号单一来源：package.json 为唯一真源，发布物与页面文案必须同步
{
  const pkg = JSON.parse(await readFile(path.join(ROOT, 'package.json'), 'utf8'))
  const version = pkg.version
  const versionClaims = [
    ['README.md', `**工作版本**：v${version}`],
    ['updates.md', `## 当前版本：v${version}`],
    ['download.md', `当前版本为 **v${version}**`],
    ['index.md', `VERSION ${version} · `],
    ['index.md', `当前版本 v${version}`],
    ['00-自序.md', `当前工作版本：v${version}。`],
    ['about.md', `当前工作版本：v${version}`],
    ['book/book.yaml', `version: v${version}`],
    ['.vitepress/config.mts', `version: '${version}'`],
    ['updates.md', `description: 查看《企业 AI 落地实战手册》v${version} 的范围`],
  ]
  const cache = new Map()
  for (const [file, claim] of versionClaims) {
    if (!cache.has(file)) cache.set(file, await readFile(path.join(ROOT, file), 'utf8'))
    if (!cache.get(file).includes(claim)) errors.push(`${file}：版本口径未与 package.json（v${version}）同步，缺少「${claim}」`)
  }
}

if (errors.length) {
  console.error('内容校验失败：')
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log(`内容校验通过：检查了 ${files.length} 个Markdown文件的本地链接及 ${activeRules.length} 条 P0 一致性规则（规则表驱动）。`)
