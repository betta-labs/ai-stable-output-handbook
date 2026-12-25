# 机器可读契约（schemas/）

本目录把附录 A 中适合进入代码仓或受控编排平台的模板，沉淀为可解析、可校验的 JSON Schema 与样例。它约束的是**字段结构是否齐全、样例是否符合结构**，不替代附录 A 的填写要求、人工验证、权限与业务判断。

## 包含什么

- 四份核心 schema：`skill-card.schema.json`（附录 A 第 11 节）、`agent-contract.schema.json`（第 12 节）、`workflow-contract.schema.json`（第 26 节）、`golden-set.schema.json`（第 29 节，JSONL 每行一条）。
- 一份输出 schema：`meeting-minutes-output.schema.json`，被 Skill 样例的 `output_schema` 字段引用，并与附录 A 第 11 节内嵌的 JSON 示例保持一致。
- `examples/` 下的可校验样例：每个 schema 至少一份；样例均来自书中的教学情景或抽象化场景，不含真实客户、个人或内部配置。
- 校验脚本：`scripts/check-schemas.mjs`（由 `pnpm lint:content` 调用，也可单独运行 `pnpm lint:schemas`）。它检查样例逐条通过 schema、附录 A 第 11 节 YAML 头信息覆盖 Skill schema 必填字段且无未定义字段、附录 A 内嵌输出 schema 与本目录文件一致，以及下方映射表与 `scripts/schema-index.mjs` 同源。

## 模板 → schema → 样例

<!-- schema-index:start -->
| 模板 | 机器可读 schema | 可校验样例 | 说明 |
| --- | --- | --- | --- |
| [第 11 节 Skill 卡模板](../book/appendices/app-a-templates.md#asset-skill-card) | [skill-card.schema.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/skill-card.schema.json) | [skill-card.weekly-meeting.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/examples/skill-card.weekly-meeting.json) | SKILL.md 头信息与输入输出／验证／回退字段；样例对应 UC-PROD-001 周会纪要 |
| [第 12 节 Agent 运行合约模板](../book/appendices/app-a-templates.md#asset-agent-contract) | [agent-contract.schema.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/agent-contract.schema.json) | [agent-contract.ticket-investigation.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/examples/agent-contract.ticket-investigation.json) | 自主等级、Skill、工具白名单、状态、预算与接管；样例为 L3 只读工单调查 |
| [第 26 节 通用工作流合约](../book/appendices/app-a-templates.md#asset-workflow-contract) | [workflow-contract.schema.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/workflow-contract.schema.json) | [workflow-contract.weekly-meeting.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/examples/workflow-contract.weekly-meeting.json) | 步骤、人工控制点、验证、回退与指标；样例与第 16 章教学情景一一致 |
| [第 29 节 Golden Set 与评测集模板](../book/appendices/app-a-templates.md#asset-golden-set) | [golden-set.schema.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/golden-set.schema.json) | [golden-set.customer-reply.jsonl](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/examples/golden-set.customer-reply.jsonl) | JSONL 每行一条脱敏样本，逐行校验正常、边界、历史失败与转人工分类 |
<!-- schema-index:end -->

## 输出 schema

<!-- schema-output:start -->
| 输出 schema | 可校验样例 | 说明 |
| --- | --- | --- |
| [meeting-minutes-output.schema.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/meeting-minutes-output.schema.json) | [meeting-minutes-output.weekly-meeting.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/examples/meeting-minutes-output.weekly-meeting.json) | 第 11 节 Skill 样例的 output_schema；与附录 A 内嵌的 JSON 示例保持一致 |
<!-- schema-output:end -->

## 使用边界

- 样例通过 schema 不代表可以投入运行：仍要完成附录 A 的填写、Owner 确认、验证与回退，并按阶段与风险补齐资产。
- 字段需要随场景小幅变化时，优先修改 schema 并同步附录 A、样例与映射表，不要在仓库里另存一份私有变体。
- 校验只证明结构合规，不判定内容质量、业务授权或合规性；这些仍由对应的业务 Owner、知识 Owner、技术/安全 Owner 判断。

## 维护

修改 `scripts/schema-index.mjs`、schema 或样例后，运行 `pnpm schemas:index` 更新映射表，再运行 `pnpm lint:content` 确认门禁通过。
