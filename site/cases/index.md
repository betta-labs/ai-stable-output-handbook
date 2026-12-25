---
title: 企业 AI 落地案例库
description: 按公开案例、教学情景、受控运行证据与动态事实卡四类材料组织的企业 AI 案例库，每条标注来源、可确认事实、控制启示与不可外推边界。
pageClass: cases-page
outline: false
aside: false
editLink: false
---

<header class="asset-hero">
  <p class="editorial-kicker">RESEARCH INDEX / CASES & EVIDENCE</p>
  <h1>企业 AI 落地案例库</h1>
  <p class="asset-hero__lede">收录可追溯的企业 AI 落地公开案例，用于理解控制问题为何真实存在、不同组织如何选择起点和边界。所有案例只支持其来源记载的特定事实，不构成效果承诺、采购建议或通用基准。</p>
</header>

<div class="evidence-taxonomy" aria-label="四类证据材料">
  <div class="evidence-type"><span class="evidence-type__status">PUBLIC / SOURCED</span><strong>公开案例</strong><p>看来源记载的有限事实与不可外推事项。</p></div>
  <div class="evidence-type"><span class="evidence-type__status">TEACHING / SYNTHETIC</span><strong>教学情景</strong><p>练习填写模板，不当作真实企业成效。</p></div>
  <div class="evidence-type"><span class="evidence-type__status">CONTROLLED / PENDING</span><strong>受控运行证据</strong><p>只在已记录范围内引用，待验证项不得省略。</p></div>
  <div class="evidence-type"><span class="evidence-type__status">DATED / REVIEWED</span><strong>动态事实卡</strong><p>引用时带核验日期，决策前重新确认。</p></div>
</div>

> 阅读案例前，请先了解[案例与证据的分类边界](guide)。公开案例、教学情景和受控运行证据承担不同的证明责任，不可混用。

## 如何使用本案例库

1. **按行业浏览**：找到与你业务环境相近的组织，看它们选择了什么场景、回避了什么场景。
2. **按场景浏览**：如果你已经有候选场景，看其他组织在同类场景上的控制设计和失败教训。
3. **按厂商浏览**：了解 OpenAI、Anthropic 等厂商公开披露的客户案例及其适用范围。
4. **提取控制启示**：每个案例末尾标注“应学习的控制链”和“不可外推事项”，请借鉴控制逻辑而非复制数字。

## 按厂商分类

| 厂商 | 核验状态 | 说明 | 入口 |
| --- | --- | --- | --- |
| OpenAI | 已核验来源；当事方自述为主 | OpenAI 官网客户故事、合作公告及公开报道 | [OpenAI 案例汇总](openai-enterprise) |
| Anthropic | 已核验官方工程实践；B 级动态实践来源 | 官方团队实践与工程文章，外部客户案例须另核具名一手来源 | [Anthropic 案例汇总](anthropic-enterprise) |
| 其他 / 综合 | 已核验来源；含监管裁决与官方文件 | 来自监管裁决、调查报道、政府公开文件的案例 | [第 16 章公开案例表](../../book/chapters/ch16-public-cases-and-teaching-scenarios.md) |

> 表中不写案例数量：数量会随核验进度变化，固定数字容易过期。以各汇总页与[附录 D 登记册](../../book/appendices/app-d-sources.md)的当前条目为准。

## 按行业分类（当前已核验收录范围）

| 行业 | 典型场景 | 已登记案例入口 |
| --- | --- | --- |
| 金融服务 | 知识检索、研究助理、合规审查、报告草拟、客服自动化 | Morgan Stanley 内部知识助理（第 16 章）、Klarna 客服与运营辅助（[OpenAI 案例汇总](openai-enterprise)）、工商银行“工银智涌”、中国平安开放模型协同（第 16 章） |
| 教育与学习 | 个性化辅导、语言对话练习 | Khan Academy、Duolingo（[OpenAI 案例汇总](openai-enterprise)） |
| 公共部门 | 市民问答、政策检索、AI 用例台账 | 纽约市 MyCity、GSA 与美国劳工部用例库存（第 16 章） |
| 能源与制造 | 电网调度辅助、全栈智能体平台 | 南方电网全栈电力系统智能体（第 16 章） |
| 科技与研发协作 | 编码 Agent、跨职能协作、Skill 沉淀 | PocketOS 编码 Agent 事故（第 16 章）、三星数据边界事件（第 16 章）、Anthropic 内部工程与非工程团队实践（[Anthropic 实践汇总](anthropic-enterprise)） |

> 本案例库只收录具备可核验公开来源的实例；尚未完成来源核验与不可外推边界审查的行业暂不以空表占位。

## 按场景分类

| 场景 | 控制要点 | 已登记案例入口 |
| --- | --- | --- |
| 对外问答 / 客服 | 权威知识来源、拒答/转人工、纠错证据、承诺边界 | Air Canada 聊天机器人、纽约市 MyCity（第 16 章）、Klarna（[OpenAI 案例汇总](openai-enterprise)） |
| 内部知识检索 | 引用定位、人工定稿、知识 Owner、评测机制 | Morgan Stanley 内部知识助理（第 16 章） |
| 代码生成 / 辅助 | 安全审查、依赖控制、测试覆盖、人工确认 | PocketOS AI 编码 Agent 事故（第 16 章）、MIT GitHub Copilot 现场实验（附录 D） |
| Agent / 自动化 | 最小权限、隔离、独立授权、回退演练、异地备份 | PocketOS AI 编码 Agent 事故、南方电网全栈智能体（第 16 章） |
| 数据处理 / 分析 | 数据分类、脱敏、访问控制、Shadow AI 治理 | 三星公共工具数据边界事件（第 16 章） |

## 核验状态与维护责任

| 你要确认什么 | 到哪里看 | 谁负责 |
| --- | --- | --- |
| 案例是否有可定位的一手来源、来源等级如何 | [附录 D：来源与事实维护规范](../../book/appendices/app-d-sources.md)（`CA-*` 登记册与来源等级定义） | 案例录入者给出来源；按附录 D 复核规则核验 |
| 案例支持什么、不能外推什么 | [案例与证据阅读指南](guide)、[第 16 章](../../book/chapters/ch16-public-cases-and-teaching-scenarios.md)就地证据标签 | 案例录入者标注"应学习的控制链"与"不可外推事项" |
| 模型、API、工具或连接器信息是否仍然有效 | [模型与工具动态事实卡登记册](../../materials/facts/模型与工具动态事实卡登记册.md) | 事实卡 Owner 按核验日期复核，引用时须带日期 |
| 本组织自己的试点观察属于哪一类 | [P2 试点证据包](../../materials/evidence/README.md) | 用例 Owner 在受控位置保存样本、审核与运行记录 |

公开案例、教学情景、受控运行证据和动态事实卡承担不同证明责任，**全站只用这四类名称**；新增案例不得创造第五类，也不得把教学情景转写为真实项目结论。案例信息变化时按[案例写作模板](template)提交可复核修订，并同步检查附录 D 登记册与相关章节引用。

## 如何新增一个案例

如果你希望补充案例，请按照[案例写作模板](template)准备以下信息：

1. **可定位来源**：官方公告、监管文件、权威媒体报道的 URL 和发布日期
2. **可确认的有限事实**：只写来源明确记载的内容，不推测、不扩展
3. **控制启示**：这个案例对任务定义、风险、评测、发布或回退有什么启发
4. **不可外推事项**：明确说明什么不能从这个案例推导出来
5. **来源等级**：当事方自述 / 监管裁决 / 独立调查报道 / 多方交叉验证

提交前请自查：是否区分了“当事方称”与“已查证”？是否标注了时间和适用范围？是否避免了把单一案例当成通用结论？

## 相关资源

- [案例与证据阅读指南](guide) — 不同材料类型的证明责任和使用边界
- [第 16 章：公开案例、教学情景与完整案例集](../../book/chapters/ch16-public-cases-and-teaching-scenarios.md) — 手册正文中的案例深读
- [附录 D：来源与事实维护规范](../../book/appendices/app-d-sources.md) — 案例来源等级、复核规则和更新机制
- [附录 G：AI Failure Casebook](../../book/appendices/app-g-failure-casebook.md) — 失败案例汇编
