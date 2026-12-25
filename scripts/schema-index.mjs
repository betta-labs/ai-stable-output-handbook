// 机器可读资产映射（唯一来源）：模板 → JSON Schema → 可校验样例。
// templates.md 与 schemas/README.md 中的映射表由 scripts/apply-schema-index.mjs 生成；
// 修改后运行 `pnpm schemas:index`，内容门禁会比对两处是否与本文件一致。

export const REPO_BLOB_BASE = 'https://github.com/betta-labs/enterprise-ai-handbook/blob/main/'

export const APPENDIX_FILE = 'book/appendices/app-a-templates.md'

export const SCHEMA_ASSETS = [
  {
    template: 11,
    anchor: 'asset-skill-card',
    name: 'Skill 卡模板',
    schema: 'schemas/skill-card.schema.json',
    example: 'schemas/examples/skill-card.weekly-meeting.json',
    note: 'SKILL.md 头信息与输入输出／验证／回退字段；样例对应 UC-PROD-001 周会纪要',
  },
  {
    template: 12,
    anchor: 'asset-agent-contract',
    name: 'Agent 运行合约模板',
    schema: 'schemas/agent-contract.schema.json',
    example: 'schemas/examples/agent-contract.ticket-investigation.json',
    note: '自主等级、Skill、工具白名单、状态、预算与接管；样例为 L3 只读工单调查',
  },
  {
    template: 26,
    anchor: 'asset-workflow-contract',
    name: '通用工作流合约',
    schema: 'schemas/workflow-contract.schema.json',
    example: 'schemas/examples/workflow-contract.weekly-meeting.json',
    note: '步骤、人工控制点、验证、回退与指标；样例与第 16 章教学情景一一致',
  },
  {
    template: 29,
    anchor: 'asset-golden-set',
    name: 'Golden Set 与评测集模板',
    schema: 'schemas/golden-set.schema.json',
    example: 'schemas/examples/golden-set.customer-reply.jsonl',
    note: 'JSONL 每行一条脱敏样本，逐行校验正常、边界、历史失败与转人工分类',
  },
]

// 第 11 节 Skill 样例引用的输出契约，以及与之配套的输出样例。
export const SUPPORTING_SCHEMAS = [
  {
    schema: 'schemas/meeting-minutes-output.schema.json',
    example: 'schemas/examples/meeting-minutes-output.weekly-meeting.json',
    note: '第 11 节 Skill 样例的 output_schema；与附录 A 内嵌的 JSON 示例保持一致',
  },
]

export function renderSchemaTable() {
  const rows = SCHEMA_ASSETS.map((asset) => {
    const label = `[第 ${asset.template} 节 ${asset.name}](../${APPENDIX_FILE}#${asset.anchor})`
    const schema = `[${asset.schema.split('/').pop()}](${REPO_BLOB_BASE}${asset.schema})`
    const example = `[${asset.example.split('/').pop()}](${REPO_BLOB_BASE}${asset.example})`
    return `| ${label} | ${schema} | ${example} | ${asset.note} |`
  })
  return [
    '| 模板 | 机器可读 schema | 可校验样例 | 说明 |',
    '| --- | --- | --- | --- |',
    ...rows,
  ].join('\n')
}

export function renderSupportingTable() {
  const rows = SUPPORTING_SCHEMAS.map((item) => {
    const schema = `[${item.schema.split('/').pop()}](${REPO_BLOB_BASE}${item.schema})`
    const example = `[${item.example.split('/').pop()}](${REPO_BLOB_BASE}${item.example})`
    return `| ${schema} | ${example} | ${item.note} |`
  })
  return [
    '| 输出 schema | 可校验样例 | 说明 |',
    '| --- | --- | --- |',
    ...rows,
  ].join('\n')
}
