// 机器可读契约校验：schemas/ 的四份核心 schema 与配套输出 schema，
// 可校验样例、附录 A 的 YAML/JSON 内嵌样例、以及 templates.md 与 schemas/README.md 的映射表。
// 由 scripts/check-content.mjs 调用；也可单独运行 `node scripts/check-schemas.mjs`。

import { readFile, access } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import {
  APPENDIX_FILE,
  REPO_BLOB_BASE,
  SCHEMA_ASSETS,
  SUPPORTING_SCHEMAS,
  renderSchemaTable,
  renderSupportingTable,
} from './schema-index.mjs'

const exists = (file) => access(file).then(() => true, () => false)

function typeMatches(type, data) {
  switch (type) {
    case 'object':
      return data !== null && typeof data === 'object' && !Array.isArray(data)
    case 'array':
      return Array.isArray(data)
    case 'integer':
      return Number.isInteger(data)
    case 'number':
      return typeof data === 'number' && Number.isFinite(data)
    case 'string':
      return typeof data === 'string'
    case 'boolean':
      return typeof data === 'boolean'
    default:
      return true
  }
}

// 仅实现本项目 schema 用到的 JSON Schema 子集：type / required / properties /
// additionalProperties / items / enum / pattern / minItems / minLength / minProperties / minimum。
export function validateSchema(schema, data, at = '$', errors = []) {
  if (schema.type && !typeMatches(schema.type, data)) {
    errors.push(`${at}：应为 ${schema.type}，实际为 ${Array.isArray(data) ? 'array' : data === null ? 'null' : typeof data}`)
    return errors
  }
  if (schema.enum && !schema.enum.some((value) => JSON.stringify(value) === JSON.stringify(data))) {
    errors.push(`${at}：取值必须属于 ${schema.enum.join(' / ')}`)
  }
  if (typeof data === 'string') {
    if (schema.minLength !== undefined && data.length < schema.minLength) errors.push(`${at}：长度不足 ${schema.minLength}`)
    if (schema.pattern) {
      let pattern
      try {
        pattern = new RegExp(schema.pattern)
      } catch {
        errors.push(`${at}：schema pattern 无法解析`)
      }
      if (pattern && !pattern.test(data)) errors.push(`${at}：不匹配 pattern ${schema.pattern}`)
    }
  }
  if (typeof data === 'number' && schema.minimum !== undefined && data < schema.minimum) {
    errors.push(`${at}：必须 ≥ ${schema.minimum}`)
  }
  if (typeMatches('object', data)) {
    const keys = Object.keys(data)
    if (schema.minProperties !== undefined && keys.length < schema.minProperties) errors.push(`${at}：至少需要 ${schema.minProperties} 个字段`)
    for (const key of schema.required ?? []) {
      if (!(key in data)) errors.push(`${at}：缺少必填字段 ${key}`)
    }
    for (const key of keys) {
      if (schema.properties && key in schema.properties) {
        validateSchema(schema.properties[key], data[key], `${at}.${key}`, errors)
      } else if (schema.additionalProperties === false) {
        errors.push(`${at}：不允许的字段 ${key}`)
      }
    }
  }
  if (Array.isArray(data)) {
    if (schema.minItems !== undefined && data.length < schema.minItems) errors.push(`${at}：至少需要 ${schema.minItems} 项`)
    if (schema.items) data.forEach((item, index) => validateSchema(schema.items, item, `${at}[${index}]`, errors))
  }
  return errors
}

async function parseJsonFile(file, label, errors) {
  const text = await readFile(file, 'utf8')
  try {
    return JSON.parse(text)
  } catch {
    errors.push(`${label}：不是合法 JSON`)
    return undefined
  }
}

export async function checkSchemas(root) {
  const errors = []
  let sampleCount = 0
  const appendix = await readFile(path.join(root, APPENDIX_FILE), 'utf8')

  for (const asset of SCHEMA_ASSETS) {
    const schemaAbs = path.join(root, asset.schema)
    if (!(await exists(schemaAbs))) {
      errors.push(`缺少 schema 文件 ${asset.schema}`)
      continue
    }
    const schema = await parseJsonFile(schemaAbs, asset.schema, errors)
    if (schema) {
      if (!schema.$schema || !schema.title || schema.type !== 'object' || !Array.isArray(schema.required) || !schema.required.length || !schema.properties) {
        errors.push(`${asset.schema}：必须声明 $schema、title、type=object、required 与 properties`)
      } else {
        const missing = schema.required.filter((key) => !(key in schema.properties))
        if (missing.length) errors.push(`${asset.schema}：required 中的字段未在 properties 定义（${missing.join('、')}）`)
      }
    }

    const exampleAbs = path.join(root, asset.example)
    if (!(await exists(exampleAbs))) {
      errors.push(`缺少可校验样例 ${asset.example}`)
    } else if (schema) {
      const text = await readFile(exampleAbs, 'utf8')
      if (asset.example.endsWith('.jsonl')) {
        const lines = text.split('\n').filter((line) => line.trim())
        if (!lines.length) errors.push(`${asset.example}：JSONL 至少需要一行样本`)
        lines.forEach((line, index) => {
          let data
          try {
            data = JSON.parse(line)
          } catch {
            errors.push(`${asset.example} 第 ${index + 1} 行：不是合法 JSON`)
            return
          }
          sampleCount++
          errors.push(...validateSchema(schema, data).map((message) => `${asset.example} 第 ${index + 1} 行：${message}`))
        })
      } else {
        const data = await parseJsonFile(exampleAbs, asset.example, errors)
        if (data !== undefined) {
          sampleCount++
          errors.push(...validateSchema(schema, data).map((message) => `${asset.example}：${message}`))
          if (data.output_schema && !(await exists(path.join(root, data.output_schema)))) {
            errors.push(`${asset.example}：output_schema 指向的 ${data.output_schema} 不存在`)
          }
        }
      }
    }

    if (!appendix.includes(`${REPO_BLOB_BASE}${asset.schema}`)) errors.push(`附录 A：第 ${asset.template} 节缺少到 ${asset.schema} 的链接`)
    if (!appendix.includes(`${REPO_BLOB_BASE}${asset.example}`)) errors.push(`附录 A：第 ${asset.template} 节缺少到 ${asset.example} 的链接`)
    if (!appendix.includes(`id="${asset.anchor}"`)) errors.push(`附录 A：缺少 ${asset.anchor} 锚点`)
  }

  for (const item of SUPPORTING_SCHEMAS) {
    const schemaAbs = path.join(root, item.schema)
    const exampleAbs = path.join(root, item.example)
    if (!(await exists(schemaAbs))) {
      errors.push(`缺少 schema 文件 ${item.schema}`)
      continue
    }
    const schema = await parseJsonFile(schemaAbs, item.schema, errors)
    if (!(await exists(exampleAbs))) {
      errors.push(`缺少可校验样例 ${item.example}`)
      continue
    }
    const data = await parseJsonFile(exampleAbs, item.example, errors)
    if (schema && data !== undefined) {
      sampleCount++
      errors.push(...validateSchema(schema, data).map((message) => `${item.example}：${message}`))
    }
  }

  // 附录 A 第 11 节 YAML 头信息：顶层字段必须覆盖 Skill schema 的全部必填项，且不出现未定义字段
  const yamlMatch = /```yaml\n([\s\S]*?)```/.exec(appendix)
  const skillSchemaAbs = path.join(root, 'schemas/skill-card.schema.json')
  if (!yamlMatch) {
    errors.push('附录 A 第 11 节：缺少机器可读 Skill 清单的 YAML 样例')
  } else if (await exists(skillSchemaAbs)) {
    const skillSchema = await parseJsonFile(skillSchemaAbs, 'schemas/skill-card.schema.json', errors)
    const topKeys = [...new Set(yamlMatch[1].split('\n').map((line) => /^([a-z_]+):/.exec(line)?.[1]).filter(Boolean))]
    if (skillSchema) {
      for (const key of skillSchema.required ?? []) {
        if (!topKeys.includes(key)) errors.push(`附录 A 第 11 节 YAML 样例：缺少 schema 必填字段 ${key}`)
      }
      for (const key of topKeys) {
        if (!(key in (skillSchema.properties ?? {}))) errors.push(`附录 A 第 11 节 YAML 样例：字段 ${key} 未在 skill-card.schema.json 定义`)
      }
    }
  }

  // 附录 A 第 11 节内嵌的输出 schema 必须与 schemas/meeting-minutes-output.schema.json 完全一致
  if (yamlMatch) {
    const afterYaml = appendix.slice(yamlMatch.index + yamlMatch[0].length)
    const jsonMatch = /```json\n([\s\S]*?)```/.exec(afterYaml)
    const outputSchemaAbs = path.join(root, 'schemas/meeting-minutes-output.schema.json')
    if (!jsonMatch) {
      errors.push('附录 A 第 11 节：缺少内嵌的输出 JSON Schema 示例')
    } else if (await exists(outputSchemaAbs)) {
      const inline = JSON.parse(jsonMatch[1])
      const fileSchema = await parseJsonFile(outputSchemaAbs, 'schemas/meeting-minutes-output.schema.json', errors)
      if (fileSchema && JSON.stringify(inline) !== JSON.stringify(fileSchema)) {
        errors.push('附录 A 第 11 节内嵌输出 schema 与 schemas/meeting-minutes-output.schema.json 不一致，请同步两处')
      }
    }
  }

  // 模板总览与 schemas/README.md 的映射表必须与 scripts/schema-index.mjs 同源
  const schemaTable = renderSchemaTable()
  const supportingTable = renderSupportingTable()
  for (const doc of ['site/templates.md', 'schemas/README.md']) {
    const docAbs = path.join(root, doc)
    if (!(await exists(docAbs))) {
      errors.push(`缺少 ${doc}`)
      continue
    }
    const text = await readFile(docAbs, 'utf8')
    if (!text.includes(schemaTable)) errors.push(`${doc}：模板→schema→样例映射表与 scripts/schema-index.mjs 不一致，请运行 pnpm schemas:index`)
    if (!text.includes(supportingTable)) errors.push(`${doc}：输出 schema 映射表与 scripts/schema-index.mjs 不一致，请运行 pnpm schemas:index`)
  }

  return { errors, sampleCount }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const { errors, sampleCount } = await checkSchemas(process.cwd())
  if (errors.length) {
    console.error('机器可读契约校验失败：')
    for (const error of errors) console.error(`- ${error}`)
    process.exit(1)
  }
  console.log(`机器可读契约校验通过：4 份核心 schema + ${SUPPORTING_SCHEMAS.length} 份输出 schema，${sampleCount} 条样例通过校验。`)
}
