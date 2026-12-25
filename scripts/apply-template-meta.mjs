/**
 * 把 scripts/template-meta.mjs 的八项元数据写入附录 A 各节，并生成 templates.md 的模板主索引表。
 * 用法：node scripts/apply-template-meta.mjs [--write|--check]
 * 默认 --write；--check 只比对，不一致时退出码 1（供 check-content.mjs 与 CI 调用）。
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { TEMPLATE_META, META_VERSION, META_DATE } from './template-meta.mjs'

const APPENDIX = 'book/appendices/app-a-templates.md'
const TEMPLATES = 'site/templates.md'
const INDEX_HEADING = '## 模板主索引：55 个模板的用法与依赖'

export const META_LABELS = ['使用场景', '适用阶段', '前置依赖', '必填字段', '责任角色', '完成标准', '示例', '版本与维护']
const headingPattern = /^## (\d+)\. (.+)$/
const anchorLine = (n) => `<a id="tpl-${n}"></a>`

export function validateMeta(meta) {
  const errors = []
  if (meta.length !== 55) errors.push(`模板元数据应为 55 条，当前 ${meta.length} 条`)
  const seen = new Set()
  for (const m of meta) {
    if (!Number.isInteger(m.n) || m.n < 1 || m.n > 55) errors.push(`模板元数据节号越界：${m.n}`)
    if (seen.has(m.n)) errors.push(`模板元数据节号重复：${m.n}`)
    seen.add(m.n)
    for (const key of ['scene', 'stage', 'depends', 'fields', 'owner', 'done', 'example', 'maintain', 'review']) {
      if (!m[key] || typeof m[key] !== 'string') errors.push(`第 ${m.n} 节元数据缺少 ${key}`)
    }
    for (const ref of `${m.depends} ${m.example} ${m.done}`.matchAll(/第 (\d+) 节/g)) {
      const n = Number(ref[1])
      if (n < 1 || n > 55) errors.push(`第 ${m.n} 节元数据引用了不存在的第 ${n} 节`)
      if (n === m.n && m.depends.includes(`第 ${n} 节`)) errors.push(`第 ${m.n} 节的前置依赖不能指向自己`)
    }
  }
  return errors
}

export function renderMetaBlock(m) {
  return [
    '**模板元数据**',
    `- 使用场景：${m.scene}`,
    `- 适用阶段：${m.stage}`,
    `- 前置依赖：${m.depends}`,
    `- 必填字段：${m.fields}`,
    `- 责任角色：${m.owner}`,
    `- 完成标准：${m.done}`,
    `- 示例：${m.example}`,
    `- 版本与维护：${META_VERSION}（${META_DATE}） · 维护：${m.maintain} · 复核：${m.review}`,
  ]
}

function stripMetaBlocks(lines) {
  const cleaned = []
  let i = 0
  while (i < lines.length) {
    if (lines[i] === '**模板元数据**') {
      if (cleaned.length && cleaned[cleaned.length - 1] === '') cleaned.pop()
      i += 1
      while (i < lines.length && lines[i].trim() !== '') i += 1
      while (i < lines.length && lines[i].trim() === '') i += 1
      continue
    }
    cleaned.push(lines[i])
    i += 1
  }
  return cleaned
}

export function renderAppendix(text) {
  const bySection = new Map(TEMPLATE_META.map((m) => [m.n, m]))
  const lines = stripMetaBlocks(text.split('\n'))
  const out = []
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]
    const match = headingPattern.exec(line)
    if (!match) {
      out.push(line)
      continue
    }
    const n = Number(match[1])
    const meta = bySection.get(n)
    if (!meta) {
      out.push(line)
      continue
    }
    while (out.length && out[out.length - 1] === '') out.pop()
    let j = i + 1
    while (j < lines.length && lines[j].trim() === '') j += 1
    i = j - 1
    if (out[out.length - 1] !== anchorLine(n)) out.push(anchorLine(n), '')
    out.push(line, '', ...renderMetaBlock(meta), '')
  }
  return out.join('\n')
}

function templateNameFromAppendix(text) {
  const names = new Map()
  for (const line of text.split('\n')) {
    const match = headingPattern.exec(line)
    if (match) names.set(Number(match[1]), match[2].trim())
  }
  return names
}

export function renderIndexSection(appendixText) {
  const names = templateNameFromAppendix(appendixText)
  const rows = TEMPLATE_META.map(
    (m) =>
      `| [第 ${m.n} 节](../${APPENDIX}#tpl-${m.n}) | ${names.get(m.n) ?? ''} | ${m.stage} | ${m.depends} | ${m.owner} |`,
  )
  return [
    INDEX_HEADING,
    '',
    '下表是附录 A 各节「模板元数据」的检索视图：先按阶段定位，再看前置依赖是否已具备。只取当前必需项，不要一次填齐。',
    '',
    '| 节 | 模板 | 适用阶段 | 前置依赖 | 责任角色 |',
    '| --- | --- | --- | --- | --- |',
    ...rows,
  ].join('\n')
}

export function replaceIndexSection(templatesText, indexSection) {
  const start = templatesText.indexOf(INDEX_HEADING)
  if (start === -1) return null
  const rest = templatesText.slice(start + INDEX_HEADING.length)
  const next = rest.search(/\n## /)
  const end = next === -1 ? templatesText.length : start + INDEX_HEADING.length + next
  return `${templatesText.slice(0, start)}${indexSection}${templatesText.slice(end)}`
}

export async function checkTemplateMeta(root = process.cwd()) {
  const errors = validateMeta(TEMPLATE_META)
  const appendixPath = path.join(root, APPENDIX)
  const templatesPath = path.join(root, TEMPLATES)
  const appendix = await readFile(appendixPath, 'utf8')
  const templates = await readFile(templatesPath, 'utf8')
  const expectedAppendix = renderAppendix(appendix)
  if (expectedAppendix !== appendix) errors.push(`${APPENDIX}：模板元数据块与 scripts/template-meta.mjs 不一致，请运行 pnpm meta:templates`)
  const expectedTemplates = replaceIndexSection(templates, renderIndexSection(expectedAppendix))
  if (!expectedTemplates) errors.push(`${TEMPLATES}：缺少「${INDEX_HEADING}」小节`)
  else if (expectedTemplates !== templates) errors.push(`${TEMPLATES}：模板主索引与 scripts/template-meta.mjs 不一致，请运行 pnpm meta:templates`)
  return errors
}

async function main() {
  const mode = process.argv.includes('--check') ? 'check' : 'write'
  const root = process.cwd()
  const errors = validateMeta(TEMPLATE_META)
  if (errors.length) {
    console.error(errors.map((e) => `模板元数据校验失败：${e}`).join('\n'))
    process.exit(1)
  }
  const appendixPath = path.join(root, APPENDIX)
  const templatesPath = path.join(root, TEMPLATES)
  const appendix = await readFile(appendixPath, 'utf8')
  const templates = await readFile(templatesPath, 'utf8')
  const nextAppendix = renderAppendix(appendix)
  const nextTemplates = replaceIndexSection(templates, renderIndexSection(nextAppendix))
  if (!nextTemplates) {
    console.error(`${TEMPLATES}：缺少「${INDEX_HEADING}」小节`)
    process.exit(1)
  }
  if (mode === 'check') {
    const issues = await checkTemplateMeta(root)
    if (issues.length) {
      console.error(issues.map((e) => `模板元数据校验失败：${e}`).join('\n'))
      process.exit(1)
    }
    console.log(`模板元数据校验通过：55 节元数据块与主索引一致`)
    return
  }
  await writeFile(appendixPath, nextAppendix)
  await writeFile(templatesPath, nextTemplates)
  console.log(`已写入 ${APPENDIX}（55 节元数据块）与 ${TEMPLATES}（55 行主索引）`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  main()
}
