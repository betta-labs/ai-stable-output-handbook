/**
 * P0 内容一致性规则表（v3.0 阶段 0′ 门禁改造产物）
 *
 * 背景：原先约 60 条中文标题/关键短语断言硬编码在 check-content.mjs 的 if 分支里，
 * 任何章节改写都要同时改脚本，历史上已因一个空格导致 lint:content 红灯。
 * 现在把断言收敛为纯数据，脚本只负责求值；改写正文时只需更新对应条目，不必改脚本。
 *
 * 字段：
 *   id      —— 稳定编号，报错时输出，便于定位到具体条目
 *   layer   —— contract（内容契约：边界、证据、合规、职责，改写不得随意删）
 *              wording（措辞/标题字面量，阶段 1/2 改写时最可能变）
 *              structure（结构性清单：章节标题、术语表、锚点）
 *   message —— 沿用原有报错文案，避免 CI 输出突变
 *   checks  —— 全部通过则规则通过；任一失败即报 message，并附具体缺失项
 *              { source, mode, values }
 *              mode: include（values 全部出现）/ exclude（values 全部不出现）
 *                    regex（values 视为正则字符串，逐个 test）/ line（含 values[0] 的行还须含 values[1]）
 *   source  —— 必须是 check-content.mjs 中 p0Sources 的键
 *
 * 用法：node scripts/check-content.mjs --list-rules（列出规则清单与分层统计）
 *       node scripts/check-content.mjs --layer=wording（只跑某一层，重构期诊断用）
 */

export const p0Sources = {
  readme: 'README.md',
  strategicOpening: '01-开篇-企业AI战略与业务对齐.md',
  chapterOne: '01-第1章-企业AI为什么难以稳定产出.md',
  start: 'start.md',
  quickstart: 'quickstart.md',
  lightweightStart: 'lightweight-start.md',
  executiveSummary: 'executive-summary.md',
  chapterTwo: '02-第2章-自诊断：定位你的真实问题.md',
  chapterThree: '03-第3章-认知校准：AI的真实能力边界.md',
  chapterFour: '04-第4章-从单次生成到可复现工作流.md',
  chapterFive: '05-第5章-数据与知识：稳定产出的地基.md',
  chapterSix: '06-第6章-场景落地：最小闭环设计.md',
  chapterSeven: '07-第7章-员工工作方法：人机协作的日常实践.md',
  chapterEight: '08-第8章-从1到N：多场景扩展与优先级管理.md',
  chapterNine: '09-第9章-Agent与自动化：决策框架与治理要点.md',
  chapterTen: '10-第10章-能力专题：RAG、微调与多模态的适用判断.md',
  chapterEleven: '11-第11章-价值评估与评测体系：如何算清AI的账.md',
  chapterTwelve: '12-第12章-治理与组织协同.md',
  chapterFourteen: '14-第14章-AI依赖与组织韧性.md',
  chapterFifteen: '15-第15章-安全与合规.md',
  chapterSixteen: '16-第16章-完整案例集.md',
  appendix: '17-附录A-可直接复用的清单与模板.md',
  appendixD: '20-附录D-资料出处与延伸阅读.md',
  failureCasebook: '23-附录G-AI-Failure-Casebook.md',
  evidenceReadme: 'evidence/README.md',
  templates: 'templates.md',
  roiGuide: 'learn/enterprise-ai/roi.md',
  decisionKernel: '.handbook/核心决策内核.md',
  chapterResponsibilityMap: '.handbook/章节职责卡.md',
  maintenanceCadence: '.handbook/维护节奏与质量门.md',
}

export const p0ContentRules = [
  {
    id: 'P0-001', layer: 'contract',
    message: 'README.md：不得以易漂移的固定案例数量描述第 16 章公开案例',
    checks: [{ source: 'readme', mode: 'exclude', values: ['六个带来源和不可外推边界的公开案例'] }],
  },
  {
    id: 'P0-002', layer: 'contract',
    message: '01-开篇-企业AI战略与业务对齐.md：制造企业示例必须显著标注为非企业事实教学情景',
    checks: [{ source: 'strategicOpening', mode: 'regex', values: ['教学情景（非企业事实）：制造企业质检场景'] }],
  },
  {
    id: 'P0-003', layer: 'contract',
    message: 'start.md：必须将组织级取舍读者引导至战略与业务对齐页面',
    checks: [{ source: 'start', mode: 'regex', values: ['/handbook/ai-strategy-and-alignment'] }],
  },
  {
    id: 'P0-004', layer: 'contract',
    message: 'quickstart.md：必须声明其角色行动页职责，不得重定义战略、阶段闸门或指标',
    checks: [{ source: 'quickstart', mode: 'regex', values: ['本页不重定义战略、阶段闸门或指标'] }],
  },
  {
    id: 'P0-005', layer: 'wording',
    message: '第2章：必须在首段诊断细节前说明四项阻塞条件、两级诊断与读完可完成的行动产出',
    checks: [{ source: 'chapterTwo', mode: 'include', values: ['## 先看答案：先查四项阻塞条件，再做快速分诊', '读完本章，你应能完成三件事'] }],
  },
  {
    id: 'P0-006', layer: 'wording',
    message: '第6章：必须在完整步骤前提供首轮三项产出与高影响反模式',
    checks: [{ source: 'chapterSix', mode: 'include', values: ['## 先看答案：首轮先留下三项产出', '会让试点越做越乱的五种做法'] }],
  },
  {
    id: 'P0-007', layer: 'contract',
    message: '第6章：必须按后果、可恢复性与运行证据区分协作复核、逐项审核和例外升级，不能将人审写成单一动作',
    checks: [{ source: 'chapterSix', mode: 'include', values: ['按后果选择监督方式', '协作式复核', '逐项审核', '例外升级或风险相称抽检'] }],
  },
  {
    id: 'P0-008', layer: 'wording',
    message: '第4章：必须在层级细节前说明最小能力单元、可完成资产和不升级/不沉淀边界',
    checks: [{ source: 'chapterFour', mode: 'include', values: ['## 先看答案：先选最小能力单元，不要追最高层级', '读完本章，你应能完成三件事', '何时先停下而不沉淀'] }],
  },
  {
    id: 'P0-009', layer: 'wording',
    message: '第5章：必须在数据与知识细节前说明最小上下文包、可完成资产和不进入正式上下文的边界',
    checks: [{ source: 'chapterFive', mode: 'include', values: ['## 先看答案：先定义一包最小必要信息，不要先建设“大知识库”', '读完本章，你应能完成三件事', '何时先停在探索或转人工'] }],
  },
  {
    id: 'P0-010', layer: 'wording',
    message: '第9章：必须在Agent细节前说明固定流程优先、受控编排产出和不提高自主性的边界',
    checks: [{ source: 'chapterNine', mode: 'include', values: ['## 先看答案：先证明固定流程不足，再考虑提高自主性', '读完本章，你应能完成三件事', '何时不要提高自主性'] }],
  },
  {
    id: 'P0-011', layer: 'structure',
    message: '模板入口与附录A：必须保留L0三项启动路径，避免首次使用者被全量模板淹没',
    checks: [
      { source: 'templates', mode: 'include', values: ['## L0：第一次只用三项已有资产'] },
      { source: 'appendix', mode: 'include', values: ['## L0：第一次先完成三项已有资产'] },
    ],
  },
  {
    id: 'P0-012', layer: 'contract',
    message: 'start.md：必须为失控试点提供停止扩大、回退人工和记录失败的入口',
    checks: [{ source: 'start', mode: 'include', values: ['试点越做越乱', '先停止扩大和提高自主性'] }],
  },
  {
    id: 'P0-013', layer: 'contract',
    message: 'start.md：失控试点路径必须直达职责、决定权与上报规则，不能只提供技术性回退入口',
    checks: [{ source: 'start', mode: 'line', values: ['试点越做越乱', '/handbook/governance-and-organization'] }],
  },
  {
    id: 'P0-014', layer: 'wording',
    message: 'start.md：必须保留可直接开始、探索性使用与需要专业介入的能力圈边界',
    checks: [{ source: 'start', mode: 'include', values: ['## 本手册的能力圈：先判断应如何使用'] }],
  },
  {
    id: 'P0-015', layer: 'wording',
    message: '入口页面：必须保留将常见企业焦虑映射到既有章节的最小分流，且不重定义方法内核',
    checks: [{ source: 'start', mode: 'include', values: ['## 你可能正在经历的六类企业 AI 焦虑'] }],
  },
  {
    id: 'P0-016', layer: 'wording',
    message: 'README.md：三入口后必须保留六类焦虑与轻量启动的短路径，且回到既有分流页面',
    checks: [{ source: 'readme', mode: 'include', values: ['### 更短的入口：六类焦虑与轻量启动', '[按六类焦虑分流](start.md)', '[轻量启动](lightweight-start.md)'] }],
  },
  {
    id: 'P0-017', layer: 'wording',
    message: 'lightweight-start.md：轻量启动必须保留高频场景、三类证据与不跳过关键控制条件的边界',
    checks: [{ source: 'lightweightStart', mode: 'include', values: ['# 轻量启动：先跑出一个可判断的最小闭环', '## 用三类证据，而不是一个漂亮数字', '没有业务 Owner、允许输入、人工审核或回退方式时，不启动'] }],
  },
  {
    id: 'P0-018', layer: 'contract',
    message: 'lightweight-start.md：升级表必须覆盖对外、写入、多人复用、效果主张及L0三项资产的回归路径',
    checks: [{ source: 'lightweightStart', mode: 'include', values: [
      '### 出现这些条件时，补齐受控运行资产',
      '对外发送', '系统写入', '多人复用', '效果主张',
      '#asset-use-case-charter', '#asset-task-definition', '#asset-verification-checklist',
    ] }],
  },
  {
    id: 'P0-019', layer: 'contract',
    message: '第6章与附录A：关键控制点必须保留“谁判断、依据什么、记录什么、缺什么就停止”的可填写规则',
    checks: [
      { source: 'chapterSix', mode: 'regex', values: ['谁判断[\\s\\S]{0,40}依据什么[\\s\\S]{0,40}记录什么[\\s\\S]{0,40}缺什么就停止'] },
      { source: 'appendix', mode: 'regex', values: ['谁判断[\\s\\S]{0,40}依据什么[\\s\\S]{0,40}记录什么[\\s\\S]{0,40}缺什么就停止'] },
    ],
  },
  {
    id: 'P0-020', layer: 'contract',
    message: '第6章与附录A：必须区分可逆探索与受控运行，并说明切换条件',
    checks: [
      { source: 'chapterSix', mode: 'include', values: ['探索轨与受控运行轨：切换条件与证据边界'] },
      { source: 'appendix', mode: 'include', values: ['选择探索轨或受控运行轨'] },
    ],
  },
  {
    id: 'P0-021', layer: 'contract',
    message: '第6章、附录G与证据入口：必须保留探索/教学/个人体验不构成业务效果证据的统一边界',
    checks: [
      { source: 'chapterSix', mode: 'include', values: ['探索中的顺利输出、教学演练或个人体验，不是业务效果证据'] },
      { source: 'failureCasebook', mode: 'include', values: ['探索中的顺利输出、教学演练或个人体验，不是业务效果证据'] },
      { source: 'evidenceReadme', mode: 'include', values: ['探索中的顺利输出、教学演练或个人体验，不是业务效果证据'] },
    ],
  },
  {
    id: 'P0-022', layer: 'contract',
    message: '第6章与附录G：必须保留最小双向链接，帮助读者将失败模式带回闭环、暂停与回退设计',
    checks: [
      { source: 'chapterSix', mode: 'include', values: ['23-附录G-AI-Failure-Casebook.md'] },
      { source: 'failureCasebook', mode: 'include', values: ['06-第6章-场景落地：最小闭环设计.md'] },
    ],
  },
  {
    id: 'P0-023', layer: 'contract',
    message: '第5章：必须说明探索性材料不能自动升级为正式上下文或权威知识',
    checks: [{ source: 'chapterFive', mode: 'include', values: ['探索性材料', '正式运行上下文', '权威知识'] }],
  },
  {
    id: 'P0-024', layer: 'contract',
    message: '第9章：必须区分Agent的模型、任务环境与控制边界，并避免固定步数阈值',
    checks: [{ source: 'chapterNine', mode: 'include', values: ['模型层', '没有统一的失效步数', '关键检查点'] }],
  },
  {
    id: 'P0-025', layer: 'contract',
    message: '第11章：必须以单位任务、失败重试与人工接管审视规模经济性',
    checks: [{ source: 'chapterEleven', mode: 'include', values: ['单位任务可归属总成本', '失败、重试、未采用输出'] }],
  },
  {
    id: 'P0-026', layer: 'wording',
    message: '第11章与ROI专题页：必须保留损失账、代替账、验收账与正式口径的区分',
    checks: [
      { source: 'chapterEleven', mode: 'include', values: ['## 先用三笔账把讨论说清楚'] },
      { source: 'roiGuide', mode: 'include', values: ['## 一、先用三笔账对齐管理层问题'] },
    ],
  },
  {
    id: 'P0-027', layer: 'contract',
    message: '第11章：必须说明证据如何更新判断，并防止指标和激励将团队推向错误行为',
    checks: [{ source: 'chapterEleven', mode: 'include', values: ['本期证据如何改变信心', '先检查指标会奖励什么行为'] }],
  },
  {
    id: 'P0-028', layer: 'contract',
    message: '第11章与附录A：必须将业务结果或新能力表述为可否定假设，而非新增收益承诺或第四本账',
    checks: [
      { source: 'chapterEleven', mode: 'include', values: ['可否定的业务结果或新能力假设'] },
      { source: 'appendix', mode: 'include', values: ['什么可观察信号会否定上述业务结果/新能力假设'] },
    ],
  },
  {
    id: 'P0-029', layer: 'contract',
    message: '第8章：扩展排序必须保留机会成本、二阶影响与能力约束，不能依赖固定加权分或并行数量',
    checks: [{ source: 'chapterEight', mode: 'include', values: ['加入机会成本与二阶效应，再作取舍', '可用的 Owner、审核与回退能力决定并行数量'] }],
  },
  {
    id: 'P0-030', layer: 'contract',
    message: '第14章：依赖设计必须说明耦合升高时的传播风险、验证与回退要求',
    checks: [{ source: 'chapterFourteen', mode: 'include', values: ['耦合与传播方式'] }],
  },
  {
    id: 'P0-031', layer: 'contract',
    message: '第7章：必须提供员工可直接使用的暂停、拒绝与上报话术，并明确暂停/转人工权利',
    checks: [{ source: 'chapterSeven', mode: 'include', values: ['员工可直接使用的暂停、拒绝与上报话术', '任何人都可以暂停或转人工'] }],
  },
  {
    id: 'P0-032', layer: 'wording',
    message: '第7章：必须保留受限探索绿灯、最小创造动作和个人技巧进入团队评估的候选路径',
    checks: [{ source: 'chapterSeven', mode: 'include', values: ['## 先看绿灯：你可以在哪些地方安心尝试', '约 15 分钟的最小创造动作', '把个人技巧变成团队可评估的候选'] }],
  },
  {
    id: 'P0-033', layer: 'wording',
    message: 'quickstart.md：必须为一线员工保留低风险探索入口，并说明何时才进入团队模板路径',
    checks: [{ source: 'quickstart', mode: 'include', values: ['## 四、一线员工：本周三件可以安全试的事', '个人探索不必先填团队模板'] }],
  },
  {
    id: 'P0-034', layer: 'contract',
    message: '第4章与附录A：必须说明个人技巧如何成为团队候选，并用工作语言解释L0资产',
    checks: [
      { source: 'chapterFour', mode: 'include', values: ['待评估的技巧候选'] },
      { source: 'appendix', mode: 'include', values: ['### 先用工作语言理解 L0'] },
    ],
  },
  {
    id: 'P0-035', layer: 'contract',
    message: '第11章：指标说明必须包含反证式继续、缩小与暂停决策',
    checks: [{ source: 'chapterEleven', mode: 'include', values: ['评测后的反证式决策卡', '即使改善仍应暂停/缩小', '唯一权威版本'] }],
  },
  {
    id: 'P0-036', layer: 'wording',
    message: '第12章：必须明确角色决定权、替补边界及 AI Champion 的非审批职责',
    checks: [{ source: 'chapterTwelve', mode: 'include', values: ['角色、决定权与替补：不能只写一个 Owner 名称', 'AI Champion'] }],
  },
  {
    id: 'P0-037', layer: 'contract',
    message: '高管执行摘要：必须将业务赞助人明确为阶段性清障者，而非只签预算或风险的人',
    checks: [{ source: 'executiveSummary', mode: 'include', values: ['业务赞助人不是只签预算，而是在阶段中清障'] }],
  },
  {
    id: 'P0-038', layer: 'contract',
    message: '第12章：必须为支持部门保留共同设计控制的入口，避免只将其描述为末端审批',
    checks: [{ source: 'chapterTwelve', mode: 'include', values: ['让支持部门共同给出可运行条件，而不是最后才“来审批”'] }],
  },
  {
    id: 'P0-039', layer: 'contract',
    message: '第12章：必须检查激励是否错误奖励调用量、演示或扩大，并支持报告失败和正确暂停',
    checks: [{ source: 'chapterTwelve', mode: 'include', values: ['先检查激励没有把正确行为推走'] }],
  },
  {
    id: 'P0-040', layer: 'contract',
    message: '第7、12章：必须保留员工工作负担、评价方式和职责组合的边界，不将AI采用简化为岗位、使用量或个人加压',
    checks: [
      { source: 'chapterTwelve', mode: 'include', values: ['这是职责组合，不是一组必须新设的岗位', '同步调整工作负担、收益去向与评价方式'] },
      { source: 'chapterSeven', mode: 'include', values: ['AI 辅助不是把“省下来的时间”自动换成更高的个人产出配额'] },
    ],
  },
  {
    id: 'P0-041', layer: 'contract',
    message: '附录A用例立项卡：必须保留机会成本、二阶影响以及耦合/单点故障的最小记录',
    checks: [{ source: 'appendix', mode: 'include', values: ['当前不优先的备选场景/非 AI 替代方案', '耦合与传播：'] }],
  },
  {
    id: 'P0-042', layer: 'contract',
    message: 'executive-summary.md：90天路线必须保持为可调整示例，并把详细反证决策指向第11章唯一权威卡',
    checks: [{ source: 'executiveSummary', mode: 'include', values: ['一个可调整的示例节奏', '高管的反证追问', '第 11 章的反证式决策卡'] }],
  },
  {
    id: 'P0-043', layer: 'contract',
    message: '第16章：场景选择标准已位于第6章，不得保留“第5章场景标准”的过期引用',
    checks: [{ source: 'chapterSixteen', mode: 'exclude', values: ['第 5 章场景标准'] }],
  },
  {
    id: 'P0-044', layer: 'structure',
    message: '附录A与模板入口：必须保留按阶段与风险选择最小资产的低摩擦导航',
    checks: [
      { source: 'appendix', mode: 'include', values: ['## 资产地图：按阶段与风险只取当前必需的资产'] },
      { source: 'templates', mode: 'include', values: ['## 阶段 × 风险资产地图'] },
    ],
  },
  {
    id: 'P0-045', layer: 'structure',
    message: '.handbook/核心决策内核.md：缺少必需章节',
    checks: [{ source: 'decisionKernel', mode: 'include', values: [
      '## 一、唯一的核心问题', '## 二、唯一的决策链', '## 三、核心术语与边界',
      '## 四、阶段闸门与证据', '## 五、入口页面的职责边界', '## 六、变更与复核规则',
    ] }],
  },
  {
    id: 'P0-046', layer: 'contract',
    message: '内部维护资产：必须保留探索轨与受控运行轨的风险相称切换规则',
    checks: [
      { source: 'decisionKernel', mode: 'include', values: ['探索轨'] },
      { source: 'maintenanceCadence', mode: 'include', values: ['探索与受控运行'] },
    ],
  },
  {
    id: 'P0-047', layer: 'structure',
    message: '.handbook/章节职责卡.md：缺少关键章节职责',
    checks: [{ source: 'chapterResponsibilityMap', mode: 'include', values: [
      '开篇：战略与业务对齐', '第 2 章：自诊断', '第 6 章：最小闭环', '第 9 章：Agent 与自动化',
      '第 11 章：价值与评测', '第 15 章：安全与合规', '第 16 章：案例集',
    ] }],
  },
  {
    id: 'P0-048', layer: 'structure',
    message: '17-附录A-可直接复用的清单与模板.md：缺少第二使用者复现与接棒验证记录模板',
    checks: [{ source: 'appendix', mode: 'include', values: ['## 55. 第二使用者复现与接棒验证记录模板'] }],
  },
  {
    id: 'P0-049', layer: 'contract',
    message: '第5章：匿名报告观察案例必须保留来源、匿名报告标识和不可外推边界',
    checks: [{ source: 'chapterFive', mode: 'include', values: ['外部案例观察（匿名报告样本）', '不可外推', 'EnterpriseAIPlaybook_PereiraGraylinBrynjolfsson.pdf'] }],
  },
  {
    id: 'P0-050', layer: 'contract',
    message: '第6章：匿名报告观察案例必须保留来源、匿名报告标识和不可外推边界',
    checks: [{ source: 'chapterSix', mode: 'include', values: ['外部案例观察（匿名报告样本）', '不可外推', 'EnterpriseAIPlaybook_PereiraGraylinBrynjolfsson.pdf'] }],
  },
  {
    id: 'P0-051', layer: 'contract',
    message: '第12章：匿名报告观察案例必须保留来源、匿名报告标识和不可外推边界',
    checks: [{ source: 'chapterTwelve', mode: 'include', values: ['外部案例观察（匿名报告样本）', '不可外推', 'EnterpriseAIPlaybook_PereiraGraylinBrynjolfsson.pdf'] }],
  },
  {
    id: 'P0-052', layer: 'contract',
    message: '第15章：匿名报告观察案例必须保留来源、匿名报告标识和不可外推边界',
    checks: [{ source: 'chapterFifteen', mode: 'include', values: ['外部案例观察（匿名报告样本）', '不可外推', 'EnterpriseAIPlaybook_PereiraGraylinBrynjolfsson.pdf'] }],
  },
  {
    id: 'P0-053', layer: 'contract',
    message: '附录D：必须登记匿名报告观察案例的来源等级、可引用范围与成功样本边界',
    checks: [{ source: 'appendixD', mode: 'include', values: ['### 4. 匿名报告观察案例的使用边界', '`RA-001`', '成功案例选择与受访者自报限制'] }],
  },
  {
    id: 'P0-054', layer: 'structure',
    message: '.handbook/维护节奏与质量门.md：缺少必需章节',
    checks: [{ source: 'maintenanceCadence', mode: 'include', values: [
      '## 二、月度轻量复核（30–60 分钟）', '## 三、季度深度复核（半天）', '## 四、发布质量门', '## 五、变更记录模板',
    ] }],
  },
  {
    id: 'P0-055', layer: 'contract',
    message: '.handbook/维护节奏与质量门.md：必须维护关键行动的四问规则',
    checks: [{ source: 'maintenanceCadence', mode: 'include', values: ['关键行动还应能回答“谁判断、依据什么、记录什么、缺什么就停止”'] }],
  },
  {
    id: 'P0-056', layer: 'contract',
    message: '第15章：必须保留中国生成式AI专项合规、内容标识义务及OWASP Agentic安全标准参照',
    checks: [{ source: 'chapterFifteen', mode: 'include', values: ['生成式人工智能服务管理暂行办法', '人工智能生成合成内容标识办法', 'OWASP Top 10 for Agentic Applications'] }],
  },
  {
    id: 'P0-057', layer: 'contract',
    message: '第2章：阻塞条件表必须包含“流程与数据底座”前置检查',
    checks: [{ source: 'chapterTwo', mode: 'include', values: ['流程与数据底座'] }],
  },
  {
    id: 'P0-058', layer: 'contract',
    message: '.handbook/章节职责卡.md：必须反映员工升级语言和评测反证职责',
    checks: [{ source: 'chapterResponsibilityMap', mode: 'include', values: ['可直接使用的暂停/拒绝/上报话术', '反证式指标解释'] }],
  },
  {
    id: 'P0-059', layer: 'contract',
    message: '第3章：贯穿案例必须标注为教学情景（非企业事实），不得写成真实企业记录',
    checks: [{ source: 'chapterThree', mode: 'include', values: ['贯穿案例 · 教学情景（非企业事实）', 'UC-PROD-001'] }],
  },
  {
    id: 'P0-060', layer: 'structure',
    message: '第3章：必须保留「先看答案」与章首三件事两个可检验要素',
    checks: [{ source: 'chapterThree', mode: 'include', values: ['## 先看答案', '读完本章，你应能完成三件事'] }],
  },
  {
    id: 'P0-061', layer: 'wording',
    message: '第3章：最小选型流程必须保留贯穿案例的六行填写示例，让读者能照着写而不是只看原则',
    checks: [{ source: 'chapterThree', mode: 'include', values: ['同一流程用在贯穿案例上会写成这样'] }],
  },
  {
    id: 'P0-062', layer: 'contract',
    message: '第9章：贯穿案例必须标注为教学情景（非企业事实），并保持“会议纪要不加 Agent”的判断一致',
    checks: [{ source: 'chapterNine', mode: 'include', values: ['贯穿案例 · 教学情景（非企业事实）', 'UC-PROD-001'] }],
  },
  {
    id: 'P0-063', layer: 'structure',
    message: '第9章：必须保留「先看答案」与章首三件事两个可检验要素',
    checks: [{ source: 'chapterNine', mode: 'include', values: ['## 先看答案', '读完本章，你应能完成三件事'] }],
  },
  {
    id: 'P0-064', layer: 'contract',
    message: '第12章：贯穿案例必须标注为教学情景（非企业事实），并落到决定权、暂停权与接棒',
    checks: [{ source: 'chapterTwelve', mode: 'include', values: ['贯穿案例 · 教学情景（非企业事实）', 'UC-PROD-001'] }],
  },
  {
    id: 'P0-065', layer: 'structure',
    message: '第12章：必须保留「先看答案」与章首三件事两个可检验要素',
    checks: [{ source: 'chapterTwelve', mode: 'include', values: ['## 先看答案', '读完本章，你应能完成三件事'] }],
  },
  {
    id: 'P0-066', layer: 'contract',
    message: '第1章：必须保留“表象→假设→证据→根因”的判断表，不能把输出不稳定直接归因于模型',
    checks: [{ source: 'chapterOne', mode: 'include', values: ['从表象到根因', '如果怀疑', '先看什么证据', '可重复、可验证、可负责', '人物、数字和情节均为设定'] }],
  },
  {
    id: 'P0-067', layer: 'contract',
    message: '第2章：必须保留快速／深入两级诊断与“假设—证据”核对表，不能把分诊结论当作根因',
    checks: [{ source: 'chapterTwo', mode: 'include', values: ['快速诊断：5–10 分钟', '深入诊断（20–40 分钟）', '先检查什么证据'] }],
  },
  {
    id: 'P0-068', layer: 'contract',
    message: '第2章：症状总数必须与清单一致（19 项），并保留四项阻塞条件与多问题优先级判断',
    checks: [{ source: 'chapterTwo', mode: 'include', values: ['A 类 5 项、B 类 5 项、C 类 5 项、D 类 4 项', '19 个症状选项', '多个问题同时出现时，先处理哪一个'] }],
  },
  {
    id: 'P0-069', layer: 'contract',
    message: '第3章：必须保留五维参与深度、合同审阅情景与章末工程延伸，不能退回到只讲模型选型',
    checks: [{ source: 'chapterThree', mode: 'include', values: ['先判断 AI 能参与到哪一步', '合同审阅', '不能交给 AI 的决定', '工程延伸：模型与工具选型'] }],
  },
  {
    id: 'P0-070', layer: 'contract',
    message: '第4–6章：必须各保留一处填完的样例（最小能力卡 / 周会上下文包 / 首轮立项卡与任务定义）',
    checks: [
      { source: 'chapterFour', mode: 'include', values: ['一份填完的最小能力卡'] },
      { source: 'chapterFive', mode: 'include', values: ['同一个方法用在贯穿案例上', 'CTX-UC-PROD-001'] },
      { source: 'chapterSix', mode: 'include', values: ['填完的样例：首轮立项卡与任务定义', '第一条记录填完后长这样'] },
    ],
  },
  {
    id: 'P0-071', layer: 'contract',
    message: '第3章第六节须声明为模型与工具选型的权威位置，第10章第六节须回指第3章第六节',
    checks: [
      { source: 'chapterThree', mode: 'include', values: ['模型与工具选型的比较方法以本节为准'] },
      { source: 'chapterTen', mode: 'include', values: ['本章回答的是“是否引入 RAG、微调、多模态等专项技术路线”'] },
    ],
  },
]
