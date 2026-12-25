---
title: 模板与清单
description: 按三层资产口径定位 L0 三项基础资产、受控测试启动包与全生命周期资产库，覆盖用例立项、上下文、记忆、工具控制、评测与 Runbook，并附机器可读契约。
pageClass: assets-page
outline: false
aside: false
editLink: false
---

<!-- 工作资产目录：先按任务取最小资产，再进入完整索引。 -->

<header class="asset-hero">
  <p class="editorial-kicker">WORKING ASSETS / 55 TEMPLATES</p>
  <h1>模板与清单</h1>
  <p class="asset-hero__lede">模板不是“填完即可上线”的表单，而是把边界、责任、证据和回退方式写清楚的控制资产。先按当前阶段和风险取得 3–5 项最小资产，不要一次下载或填写全部模板。</p>
  <div class="asset-hero__meta"><span><strong>03</strong>L0 准入资产</span><span><strong>04</strong>受控测试按需补充</span><span><strong>55</strong>全生命周期模板</span></div>
</header>

<nav class="asset-jump" aria-label="模板页快速入口">
  <a href="#先选入口-你现在卡在哪里">按问题找模板</a>
  <a href="#l0-第一次只用三项已有资产">第一次只取 L0 三项</a>
  <a href="#模板主索引-55-个模板的用法与依赖">浏览 55 个模板</a>
  <a href="#阶段-×-风险资产地图-全生命周期资产库">按阶段 × 风险取用</a>
  <a href="#机器可读契约-模板、schema-与样例">机器可读契约</a>
</nav>

> **人少或预算有限？** 先看[轻量启动](/lightweight-start)：它用一个高频小场景、代替动作和三类证据帮助你决定是否值得进入受控测试。轻量启动不是删掉 Owner、允许输入、人工审核或回退；这些条件不成立时，先停在探索轨或暂停。

## 三层资产口径：先判断你在哪一层

模板按阶段和风险启用，不要求一次性填写。下表是全站统一口径，与本页、[轻量启动](/lightweight-start)和[附录 A 资产地图](../book/appendices/app-a-templates.md#资产地图-按阶段与风险只取当前必需的资产)一致。

| 层级 | 什么时候启用 | 包含什么 | 完成标准 | 不满足时怎么办 |
| --- | --- | --- | --- | --- |
| **L0 准入检查** | 有一条候选用例，要判断它是否具备进入第一轮受控测试设计的条件 | 固定三项：用例立项卡、任务定义模板、验证与回退清单 | 能说清为什么做、范围多小、谁负责、允许什么输入、谁审核、何时停止 | 任一项填不出，记录阻塞条件并回到[第 2 章自诊断](/handbook/diagnose-your-constraint)，不用更多模板补缺口 |
| **受控测试启动包** | 已确认进入受控测试，开始跑第一轮 | L0 三项 + 按任务补四项：提示词或 Skill、周度运行记录、问题升级路径、代表性样本与质量标准 | 有可复现的输入输出、审核与失败记录、明确的升级去向 | 停在 L0，不提前启用后续资产 |
| **全生命周期资产库** | 多人复用、引入 Agent/工具、发布或长期运营 | 按阶段 × 风险启用：Skill/Workflow/Agent、上下文/记忆/工具控制、Golden Set/Rubric/回归/发布、RACI/风险评估/审批/审计、Runbook/恢复演练/移交/退役 | 每项资产能追溯到使用场景、阶段、前置依赖、必填字段、责任人、完成标准、示例、版本与维护责任 | 只取当前必需项；R4 不是多填一份表，而是暂停并补齐阻塞条件 |

八项元数据（使用场景、适用阶段、前置依赖、必填字段、责任角色、完成标准、示例、版本与维护责任）写在附录 A 每个模板的「模板元数据」块里；下面的主索引是同一份数据的检索视图，由 `scripts/template-meta.mjs` 生成并受内容门禁校验，不在别处另写一套定义。

## 模板主索引：55 个模板的用法与依赖

下表是附录 A 各节「模板元数据」的检索视图：先按阶段定位，再看前置依赖是否已具备。只取当前必需项，不要一次填齐。

| 节 | 模板 | 适用阶段 | 前置依赖 | 责任角色 |
| --- | --- | --- | --- | --- |
| [第 1 节](../book/appendices/app-a-templates.md#tpl-1) | 最小场景选择标准清单 | 候选（G0） | 无（先用第 2 章自诊断确认约束不在别处） | 业务 Owner 判断，AI Champion 或 FDE 协助 |
| [第 2 节](../book/appendices/app-a-templates.md#tpl-2) | 任务定义模板 | 试点（L0 第 2 项） | 第 25 节用例立项卡（Owner、范围与不可接受结果已定） | 业务 Owner 定标准，流程/Skill Owner 编写 |
| [第 3 节](../book/appendices/app-a-templates.md#tpl-3) | 通用提示词模板 | 试点（受控测试启动包） | 第 2 节任务定义（输入、规则与质量标准）；第 5 章知识来源 | 流程/Skill Owner 编写，知识 Owner 确认规则来源 |
| [第 4 节](../book/appendices/app-a-templates.md#tpl-4) | 通用验证检查清单（基础版） | 试点起全程 | 第 2 节质量标准；任务特有的易错点清单（如第 5、6 节） | 审核人执行，流程 Owner 维护清单 |
| [第 5 节](../book/appendices/app-a-templates.md#tpl-5) | 会议纪要专用验证清单 | 试点 | 第 4 节基础清单；第 2 节“不得把建议写成决议”规则 | 会议主持人或指定审核人 |
| [第 6 节](../book/appendices/app-a-templates.md#tpl-6) | 客户回复起草专用验证清单 | 试点 | 第 4 节基础清单；第 16 节 Skill 卡；最新标准答复要点 | 客服业务审核人 |
| [第 7 节](../book/appendices/app-a-templates.md#tpl-7) | 周度评测记录表 | 试点起 | 第 25 节立项卡（基线与目标）；第 29 节代表性样本 | 流程 Owner 记录，业务 Owner 解释指标 |
| [第 8 节](../book/appendices/app-a-templates.md#tpl-8) | 版本命名规范 | 试点起 | 无 | 流程/Skill Owner |
| [第 9 节](../book/appendices/app-a-templates.md#tpl-9) | 问题升级路径模板 | 试点（受控测试启动包） | 第 25 节立项卡（Owner）；第 2 节任务定义（边界） | 业务 Owner 确认，流程 Owner 维护并告知使用者 |
| [第 10 节](../book/appendices/app-a-templates.md#tpl-10) | 最小闭环成功判断标准 | 试点 → 限量生产闸门 | 第 7 节周度记录；第 29 节样本；第 25 节成功与停止假设 | 业务 Owner 决定 |
| [第 11 节](../book/appendices/app-a-templates.md#tpl-11) | Skill 卡模板 | 试点起（多人复用前） | 第 2、3、4 节；第 5 章知识与上下文；第 29 节代表性样本 | Skill/流程 Owner |
| [第 12 节](../book/appendices/app-a-templates.md#tpl-12) | Agent 运行合约模板 | 试点 | 第 26 节工作流合约；第 9 章“先证明固定流程不足”的判据 | 业务 Owner 定范围，技术/平台 Owner 定控制 |
| [第 13 节](../book/appendices/app-a-templates.md#tpl-13) | 已填写示例：产品周会纪要提取 Skill | 试点 | 第 11 节模板；第 25 节立项卡（UC-PROD-001）；第 2 节任务定义 | 业务 Owner 与流程 Owner 对照替换 |
| [第 14 节](../book/appendices/app-a-templates.md#tpl-14) | 已填写示例：异常工单调查 Agent 运行合约 | 试点 | 第 12 节模板；第 26 节工作流合约；第 9 章控制层说明 | 业务 Owner 与技术 Owner 对照替换 |
| [第 15 节](../book/appendices/app-a-templates.md#tpl-15) | 变更影响与回归评测记录模板 | 限量生产起、每次变更 | 已上线的第 11/26/12 节资产；第 29 节 Golden Set | 变更发起人，Skill/流程 Owner 复核 |
| [第 16 节](../book/appendices/app-a-templates.md#tpl-16) | 已填写示例：客户咨询标准回复草拟与核验 Skill | 试点 | 第 11 节模板；第 6 节验证清单；已批准的知识来源 | 客服业务 Owner 与知识 Owner |
| [第 17 节](../book/appendices/app-a-templates.md#tpl-17) | 知识变更→影响分析→回归评测→限量发布模板 | 限量生产起 | 第 29 节样本；第 31 节回归报告；知识 Owner 确认 | 知识 Owner 主责，Skill/流程 Owner 与业务审核人配合 |
| [第 18 节](../book/appendices/app-a-templates.md#tpl-18) | AI 用例组合台账模板 | 正式或试运行用例达 3 个以上 | 各用例第 25 节立项卡与第 20 节阶段记录 | 组合负责人汇总，业务 Owner 确认 |
| [第 19 节](../book/appendices/app-a-templates.md#tpl-19) | 用例责任矩阵（企业最小 RACI） | 试点起 | 第 18 节台账；第 12 章四种责任规则（维护、执行、审批、风险接受分离） | 业务 Owner |
| [第 20 节](../book/appendices/app-a-templates.md#tpl-20) | 用例阶段闸门与组合决策卡 | 候选 → 规模化全程 | 第 18 节台账；第 30 节健康卡；第 31 节回归报告 | 业务 Owner 决定，月度组合评审确认 |
| [第 21 节](../book/appendices/app-a-templates.md#tpl-21) | 月度用例组合评审模板 | 组合运营 | 第 18 节台账；第 30 节健康卡；第 20 节闸门 | 组合负责人主持，业务 Owner 决策 |
| [第 22 节](../book/appendices/app-a-templates.md#tpl-22) | 分角色能力地图与实践认证模板 | 规模化与组织能力建设 | 第 12、13 章角色边界与职责分离 | 业务 Owner 与 AI Champion 或培训负责人 |
| [第 23 节](../book/appendices/app-a-templates.md#tpl-23) | 经理人 AI 变革行动手册 | 试点前与试点期 | 第 12 章变革节奏与激励；第 25 节立项卡 | 团队经理 |
| [第 24 节](../book/appendices/app-a-templates.md#tpl-24) | 采纳反馈与问题上报闭环模板 | 试点起 | 第 9 节升级路径；第 12 章“支持上报失败”的激励设计 | 流程 Owner 汇总，各 Owner 响应 |
| [第 25 节](../book/appendices/app-a-templates.md#tpl-25) | 用例立项卡（One-page Use Case Charter） | 候选 → 试点（L0 第 1 项） | 第 1 节场景选择；第 2 章自诊断四项阻塞条件 | 业务 Owner 填写并签署 |
| [第 26 节](../book/appendices/app-a-templates.md#tpl-26) | 通用工作流合约（Workflow Contract） | 试点起 | 第 25 节立项卡；第 11 节 Skill 卡或第 3 节提示词；第 4 节验证清单 | 流程 Owner 编写，业务 Owner 批准 |
| [第 27 节](../book/appendices/app-a-templates.md#tpl-27) | 已填写示例：客户咨询回复用例立项卡 | 试点 | 第 25 节模板；第 16 节客户回复 Skill | 客服业务 Owner 对照替换 |
| [第 28 节](../book/appendices/app-a-templates.md#tpl-28) | 已填写示例：产品周会纪要工作流合约 | 试点 | 第 26 节模板；第 13 节 Skill 卡 | 业务 Owner 与流程 Owner 对照替换 |
| [第 29 节](../book/appendices/app-a-templates.md#tpl-29) | Golden Set 与评测集模板 | 试点起 | 第 2 节质量标准；第 25 节立项卡（范围与后果） | 业务 Owner 定标准，知识 Owner 确认依据 |
| [第 30 节](../book/appendices/app-a-templates.md#tpl-30) | 用例健康卡模板 | 限量生产起 | 第 7 节周度记录；第 29 节评测；第 31 节回归与第 32 节发布记录 | 流程 Owner 汇总，业务 Owner 决策 |
| [第 31 节](../book/appendices/app-a-templates.md#tpl-31) | 回归评测报告模板 | 限量生产、受控生产或重大变更前 | 第 15 节变更记录；第 29 节 Golden Set | 报告 Owner（流程/Skill Owner）与业务审核人 |
| [第 32 节](../book/appendices/app-a-templates.md#tpl-32) | 发布登记与观察期模板 | 试点 / 限量生产 / 受控生产 | 第 31 节回归报告；第 34、35 节风险条件 | 业务 Owner 批准，技术/平台 Owner 执行 |
| [第 33 节](../book/appendices/app-a-templates.md#tpl-33) | 已填写示例：客户咨询回复 Golden Set | 试点 | 第 29 节模板；第 16 节 Skill | 客服业务 Owner 与知识 Owner |
| [第 34 节](../book/appendices/app-a-templates.md#tpl-34) | 用例级风险初筛与控制分层模板 | 候选及每次重大变更 | 第 25 节立项卡（目的、数据、动作范围） | 业务 Owner 填写，风险或安全角色复核 |
| [第 35 节](../book/appendices/app-a-templates.md#tpl-35) | AI 影响评估与风险—控制矩阵模板 | 试点、限量生产、重大变更 | 第 34 节风险初筛结论 | 业务 Owner 与适用的风险、安全、法务角色 |
| [第 36 节](../book/appendices/app-a-templates.md#tpl-36) | 风险例外审批与到期复核模板 | 试点起 | 第 34、35 节评估结论 | 控制 Owner 审核，有权审批人批准 |
| [第 37 节](../book/appendices/app-a-templates.md#tpl-37) | 审计证据索引模板 | 受控生产与审计准备 | 各阶段资产已按用例编号关联与归档 | 流程 Owner 维护，业务 Owner 确认范围 |
| [第 38 节](../book/appendices/app-a-templates.md#tpl-38) | 已填写示例：客户咨询回复的风险初筛与 AI 影响评估 | 试点 | 第 34、35 节模板；第 16 节 Skill | 客服业务 Owner 与风险复核角色 |
| [第 39 节](../book/appendices/app-a-templates.md#tpl-39) | FDE / AI COE 共创交付章程模板 | 交付启动 | 第 25 节立项卡 | 交付负责人与业务 Owner 共同确认 |
| [第 40 节](../book/appendices/app-a-templates.md#tpl-40) | 共创交付看板与阶段检查模板 | 交付全程 | 第 39 节交付章程 | 交付负责人维护，业务 Owner 确认 |
| [第 41 节](../book/appendices/app-a-templates.md#tpl-41) | 用例验收记录模板 | 验收 | 第 25 节成功假设；第 30、32 节运行与发布证据；第 55 节复现记录 | 业务 Owner 验收，交付负责人提交证据 |
| [第 42 节](../book/appendices/app-a-templates.md#tpl-42) | 能力移交与接棒清单模板 | 移交 | 第 41 节验收记录；已移交的资产与访问权限 | 交付方与接棒 Owner 共同确认 |
| [第 43 节](../book/appendices/app-a-templates.md#tpl-43) | 交付退出、扩展与复盘记录模板 | 交付结束或下一用例启动 | 第 41 节验收；第 42 节移交清单 | 交付负责人与业务 Owner |
| [第 44 节](../book/appendices/app-a-templates.md#tpl-44) | 用例事件运行手册（Runbook）模板 | 限量生产起 | 第 26 节工作流合约；第 32 节发布登记；第 47 节人工备用 | 技术/平台 Owner 编写，业务 Owner 确认 |
| [第 45 节](../book/appendices/app-a-templates.md#tpl-45) | 事件记录与无责复盘模板 | 运行期与事件后 | 第 44 节 Runbook；第 34、35 节风险与影响评估 | 事件指挥或业务 Owner，技术 Owner 参与 |
| [第 46 节](../book/appendices/app-a-templates.md#tpl-46) | 韧性与恢复演练计划模板 | 限量生产起（R3 或关键依赖逐步做实操） | 第 44 节 Runbook；第 47 节人工备用流程 | 技术/平台 Owner 组织，业务 Owner 观察 |
| [第 47 节](../book/appendices/app-a-templates.md#tpl-47) | 人工备用流程与能力基线卡模板 | 试点起 | 第 44 节 Runbook；第 25 节立项卡（业务关键性） | 业务 Owner 定最低服务，接棒 Owner 执行 |
| [第 48 节](../book/appendices/app-a-templates.md#tpl-48) | 上下文包（Context Pack）模板 | 试点起 | 第 2 节任务定义；第 5 章数据与知识边界 | 上下文 Owner 维护，知识 Owner 确认来源 |
| [第 49 节](../book/appendices/app-a-templates.md#tpl-49) | Agent 记忆合约模板 | 试点（Agent 用例） | 第 48 节上下文包；第 12 节 Agent 运行合约 | 业务、知识、技术、风险角色分工 |
| [第 50 节](../book/appendices/app-a-templates.md#tpl-50) | Agent 工具、MCP 与连接器控制卡模板 | 引入工具起 | 第 12 节运行合约；第 34、35 节风险评估 | 技术/平台 Owner 与安全或风险角色 |
| [第 51 节](../book/appendices/app-a-templates.md#tpl-51) | Agent 上下文与工具评测记录模板 | 试点起与变更回归 | 第 48、49、50 节；第 29 节样本设计 | 业务、知识、技术审核人分担 |
| [第 52 节](../book/appendices/app-a-templates.md#tpl-52) | Coding Agent 受控实践包 | 试点起 | 第 15 章安全与合规（代码与仓库的数据边界） | 技术/平台 Owner 与代码审核人 |
| [第 53 节](../book/appendices/app-a-templates.md#tpl-53) | Work Agent 受控实践包 | 试点起 | 第 12 节运行合约；第 48 节上下文包；第 50 节工具控制卡 | 业务 Owner 与技术/平台 Owner 共同确认 |
| [第 54 节](../book/appendices/app-a-templates.md#tpl-54) | Agent 目标契约模板 | 设计 → 试点 → 复核 | 第 12 节运行合约；第 25 节立项卡 | 业务 Owner 定结果，运行 Owner 配置 |
| [第 55 节](../book/appendices/app-a-templates.md#tpl-55) | 第二使用者复现与接棒验证记录模板 | 移交、验收或扩大前 | 第 11/26/44 节资产；第 42 节移交清单 | 交付方组织，业务 Owner 见证 |
## L0：第一次只用三项已有资产

如果你已经有一条候选任务，并且能说明业务 Owner、允许输入和人工接管，第一次只需要完成下列三项，来决定能否进入第一轮**受控测试设计**。它们不是新的模板，也不是对外、写入、敏感数据、跨系统工具或多人运行的授权。

| 顺序 | 先完成什么 | 使用的已有资产 | 完成后你应能回答 |
| --- | --- | --- | --- |
| 1 | 用例立项 | [用例立项卡](../book/appendices/app-a-templates.md#asset-use-case-charter) | 为什么做、范围多小、谁负责、什么结果不能接受、何时停止？ |
| 2 | 任务定义 | [任务定义模板](../book/appendices/app-a-templates.md#asset-task-definition) | 什么触发、允许什么输入、要交付什么、怎样算合格、人工保留什么判断？ |
| 3 | 验证与回退 | [通用验证清单](../book/appendices/app-a-templates.md#asset-verification-checklist) + 任务定义中的“人工控制与回退”字段 | 谁审核、依据什么、失败后回到哪条人工路径、缺什么就停止？ |

若这三项中任何一项无法填写，不要用更多模板填补缺口：记录阻塞条件并回到[第 2 章自诊断](/handbook/diagnose-your-constraint)。完成 L0 后，只有在确实开始受控测试时，才按下方受控测试启动包继续使用提示词、周度记录与样本标准等资产；涉及高风险条件时，直接按阶段×风险资产地图补齐相应控制。

## 受控测试启动包：L0 之后按任务补四项

L0 只判断"能不能进第一轮设计"。真正开始受控测试时，再按任务实际需要补下列四项；它们不是一张必须一次填齐的清单，缺哪项就先停在对应条件上。

| 补什么 | 使用的资产 | 什么时候必须补 | 完成标准 |
| --- | --- | --- | --- |
| 提示词或 Skill | [提示词模板](../book/appendices/app-a-templates.md#asset-prompt-template) · [Skill 卡](../book/appendices/app-a-templates.md#asset-skill-card) | 任务需要稳定复现，不能靠每次临时写指令 | 能由第二人按同一输入得到可比较的输出 |
| 周度运行记录 | [周度评测记录](../book/appendices/app-a-templates.md#asset-weekly-evaluation) | 开始积累样本、观察波动与人工修改 | 记录样本、通过/采用、审核与异常，而不是只记成功次数 |
| 问题升级路径 | [问题升级路径](../book/appendices/app-a-templates.md#asset-escalation-path) | 出现无法当场判断的边界、权限或质量争议 | 写清谁接、依据什么、多久内给出继续/暂停结论 |
| 代表性样本与质量标准 | [Golden Set 与评测集模板](../book/appendices/app-a-templates.md#asset-golden-set)（含 Rubric / 通过定义） | 需要比较版本、判断"是否变好" | 覆盖正常、边界与失败情形，评分标准可解释、可复核 |

## 先选入口：你现在卡在哪里

| 你现在的情况 | 先做什么 | 直接进入 |
| --- | --- | --- |
| 还在判断一个任务是否值得做 | 用业务语言写出问题、边界、Owner 和不可接受结果；R2/R3 同时完成风险判断。 | [场景选择与立项](../book/appendices/app-a-templates.md#asset-scenario-selection) · [用例立项卡](../book/appendices/app-a-templates.md#asset-use-case-charter) |
| 已选任务，想跑第一个受控闭环 | 先完成 L0 三项；进入受控测试时再固定提示词、记录失败并建立升级路径。 | [L0 三项](#l0-第一次只用三项已有资产) · [任务定义](../book/appendices/app-a-templates.md#asset-task-definition) · [验证清单](../book/appendices/app-a-templates.md#asset-verification-checklist) |
| 第一个闭环跑通，准备多人复用 | 将能力固化为 Skill/工作流，建立 Golden Set、健康卡和限量发布记录。 | [Skill 卡](../book/appendices/app-a-templates.md#asset-skill-card) · [工作流合约](../book/appendices/app-a-templates.md#asset-workflow-contract) · [发布登记](../book/appendices/app-a-templates.md#asset-release-register) |
| 准备引入 Agent、工具或权限 | 先确认固定流程是否不足，再补 Agent、上下文、记忆、工具和目标控制资产。 | [第 9 章](/handbook/agent-and-automation-governance) · [Agent 运行合约](../book/appendices/app-a-templates.md#asset-agent-contract) · [工具控制卡](../book/appendices/app-a-templates.md#asset-tool-control) |
| 已持续运行，需要评测、恢复或移交 | 用健康卡、变更回归、Runbook、人工备用和第二使用者验证维持可接管性。 | [健康卡](../book/appendices/app-a-templates.md#asset-health-card) · [Runbook](../book/appendices/app-a-templates.md#asset-runbook) · [接棒验证](../book/appendices/app-a-templates.md#asset-second-user-validation) |

## 阶段 × 风险资产地图（全生命周期资产库）

这一层不按"模板总数"取用，而按用例所处阶段与 R1–R4 风险等级交叉判断当前最低必需资产。下表是索引；完整矩阵在附录 A，两者口径一致。

[查看附录 A 的完整阶段×风险资产地图](../book/appendices/app-a-templates.md#资产地图-按阶段与风险只取当前必需的资产)。它将候选、试点、限量运行和规模化阶段与 R1–R4 风险等级交叉，只列出当前最低必需资产；R4 不是“多一份表”，而是暂停并补齐阻塞条件。

| 阶段 | 建议资产 | 进入位置 |
| --- | --- | --- |
| 选择第一个场景 | 用例立项、最小闭环、风险初筛 | [第 6 章](/handbook/design-a-minimum-closed-loop) · [附录 A 资产地图](../book/appendices/app-a-templates.md#资产地图-按阶段与风险只取当前必需的资产) |
| 固化可复现工作 | Skill 复现包、上下文包、输入/输出契约 | [第 4 章](/handbook/from-generation-to-reproducible-workflows) · [第 5 章](/handbook/data-knowledge-and-context) |
| 引入 Agent 与工具 | 记忆合约、工具控制卡、Agent 目标契约 | [第 9 章](/handbook/agent-and-automation-governance) · [附录 A](../book/appendices/app-a-templates.md#asset-agent-contract) |
| 评测与价值判断 | Rubric、运行证据、TCO/已实现收益/容量价值账本 | [第 11 章](/handbook/value-and-evaluation) · [附录 B](/appendices/metrics-and-evaluation) |
| 发布与长期运营 | Runbook、事件记录、接棒/退出、无责复盘 | [第 12 章](/handbook/governance-and-organization) · [第 14 章](/handbook/ai-dependency-and-resilience) |

## 机器可读契约：模板、schema 与样例

适合进入代码仓或受控编排平台的四个模板另有 JSON Schema 与可校验样例，位于仓库 `schemas/` 目录（[查看说明](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/README.md)）。先在附录 A 按模板填写，再把字段同步为 schema 记录；样例通过 schema 只证明结构齐全，不代替验证、审批与回退。第 11 节 Skill 样例的 `output_schema` 对应下表的输出契约，附录 A 内嵌示例与本目录文件由内容门禁比对。

<!-- schema-index:start -->
| 模板 | 机器可读 schema | 可校验样例 | 说明 |
| --- | --- | --- | --- |
| [第 11 节 Skill 卡模板](../book/appendices/app-a-templates.md#asset-skill-card) | [skill-card.schema.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/skill-card.schema.json) | [skill-card.weekly-meeting.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/examples/skill-card.weekly-meeting.json) | SKILL.md 头信息与输入输出／验证／回退字段；样例对应 UC-PROD-001 周会纪要 |
| [第 12 节 Agent 运行合约模板](../book/appendices/app-a-templates.md#asset-agent-contract) | [agent-contract.schema.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/agent-contract.schema.json) | [agent-contract.ticket-investigation.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/examples/agent-contract.ticket-investigation.json) | 自主等级、Skill、工具白名单、状态、预算与接管；样例为 L3 只读工单调查 |
| [第 26 节 通用工作流合约](../book/appendices/app-a-templates.md#asset-workflow-contract) | [workflow-contract.schema.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/workflow-contract.schema.json) | [workflow-contract.weekly-meeting.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/examples/workflow-contract.weekly-meeting.json) | 步骤、人工控制点、验证、回退与指标；样例与第 16 章教学情景一一致 |
| [第 29 节 Golden Set 与评测集模板](../book/appendices/app-a-templates.md#asset-golden-set) | [golden-set.schema.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/golden-set.schema.json) | [golden-set.customer-reply.jsonl](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/examples/golden-set.customer-reply.jsonl) | JSONL 每行一条脱敏样本，逐行校验正常、边界、历史失败与转人工分类 |
<!-- schema-index:end -->

<!-- schema-output:start -->
| 输出 schema | 可校验样例 | 说明 |
| --- | --- | --- |
| [meeting-minutes-output.schema.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/meeting-minutes-output.schema.json) | [meeting-minutes-output.weekly-meeting.json](https://github.com/betta-labs/enterprise-ai-handbook/blob/main/schemas/examples/meeting-minutes-output.weekly-meeting.json) | 第 11 节 Skill 样例的 output_schema；与附录 A 内嵌的 JSON 示例保持一致 |
<!-- schema-output:end -->

## 模板如何维护

- 每个模板的八项元数据以 `scripts/template-meta.mjs` 为唯一来源；修改后运行 `pnpm meta:templates`，内容门禁会比对附录 A 的元数据块与本页主索引，不一致即失败。
- 前置依赖只指向附录 A 的其他编号节；改动依赖时，同时检查以它为前置的模板是否受影响。
- 维护责任按职责角色命名（业务 Owner、流程/Skill Owner、技术/平台 Owner、知识 Owner 等），不写人名；人员变化时只调整角色映射。
- 复核周期写在每条元数据最后一项；重大规则、工具或组织边界变化时，不等到复核日就重新核对。

> 所有模板均以仓库当前版本为准。复用前请检查其中的版本、Owner、适用范围、四问和待验证项；R3/R4 情形仍须按组织适用要求完成业务、风险、安全、法务或行业专业判断。
