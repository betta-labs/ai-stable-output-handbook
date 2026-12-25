// 生成 templates.md 与 schemas/README.md 中的「模板 → schema → 样例」映射表。
// 数据源是 scripts/schema-index.mjs；`--check` 只比对不改写。

import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { renderSchemaTable, renderSupportingTable } from './schema-index.mjs'

const ROOT = process.cwd()
const DOCS = ['site/templates.md', 'schemas/README.md']
const BLOCKS = [
  ['schema-index', renderSchemaTable()],
  ['schema-output', renderSupportingTable()],
]

function replaceBlock(text, name, body, label) {
  const start = `<!-- ${name}:start -->`
  const end = `<!-- ${name}:end -->`
  const from = text.indexOf(start)
  const to = text.indexOf(end)
  if (from === -1 || to === -1 || to < from) throw new Error(`${label}：缺少 ${start} / ${end} 标记`)
  return `${text.slice(0, from + start.length)}\n${body}\n${text.slice(to)}`
}

const check = process.argv.includes('--check')
let changed = false

for (const doc of DOCS) {
  const file = path.join(ROOT, doc)
  const original = await readFile(file, 'utf8')
  let next = original
  for (const [name, body] of BLOCKS) next = replaceBlock(next, name, body, doc)
  if (next !== original) {
    changed = true
    if (!check) await writeFile(file, next, 'utf8')
  }
}

if (check) {
  if (changed) {
    console.error('映射表与 scripts/schema-index.mjs 不一致，请运行 pnpm schemas:index')
    process.exit(1)
  }
  console.log('映射表校验通过：site/templates.md 与 schemas/README.md 均与 schema-index 一致')
} else if (changed) {
  console.log('已更新 site/templates.md 与 schemas/README.md 的映射表')
} else {
  console.log('映射表已是最新')
}
