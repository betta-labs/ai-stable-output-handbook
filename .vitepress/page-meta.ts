/**
 * 运行手册档案馆：页面标题、摘要与稳定路由集中在此处维护。
 * Markdown 仍是唯一正文真源；本文件只补充站点阅读与SEO元信息。
 */

export type PageMeta = {
  title: string
  description: string
}

export const pageRoutes: Record<string, string> = {
  // 站点页面（原根目录页面移入 site/ 后保持稳定路由）
  'site/index.md': 'index.md',
  'site/404.md': '404.md',
  'site/start.md': 'start.md',
  'site/download.md': 'download.md',
  'site/templates.md': 'templates.md',
  'site/updates.md': 'updates.md',
  // 案例库
  'site/cases/index.md': 'cases/index.md',
  'site/cases/guide.md': 'cases/guide.md',
  'site/cases/template.md': 'cases/template.md',
  'site/cases/openai-enterprise.md': 'cases/openai-enterprise.md',
  'site/cases/anthropic-enterprise.md': 'cases/anthropic-enterprise.md',
  'site/about.md': 'about.md',
  'site/executive-summary.md': 'executive-summary.md',
  'site/quickstart.md': 'quickstart.md',
  'site/lightweight-start.md': 'lightweight-start.md',
  'book/frontmatter/preface.md': 'handbook/preface.md',
  'book/frontmatter/ai-strategy-and-alignment.md': 'handbook/ai-strategy-and-alignment.md',
  'book/chapters/ch01-why-ai-output-is-unstable.md': 'handbook/why-ai-output-is-unstable.md',
  'book/chapters/ch02-diagnose-your-constraint.md': 'handbook/diagnose-your-constraint.md',
  'book/chapters/ch03-calibrate-ai-capabilities.md': 'handbook/calibrate-ai-capabilities.md',
  'book/chapters/ch04-from-generation-to-reproducible-workflows.md': 'handbook/from-generation-to-reproducible-workflows.md',
  'book/chapters/ch05-data-knowledge-and-context.md': 'handbook/data-knowledge-and-context.md',
  'book/chapters/ch06-design-a-minimum-closed-loop.md': 'handbook/design-a-minimum-closed-loop.md',
  'book/chapters/ch07-daily-human-ai-collaboration.md': 'handbook/daily-human-ai-collaboration.md',
  'book/chapters/ch08-scale-use-cases-with-priority.md': 'handbook/scale-use-cases-with-priority.md',
  'book/chapters/ch09-agent-and-automation-governance.md': 'handbook/agent-and-automation-governance.md',
  'book/chapters/ch10-rag-finetuning-and-multimodal.md': 'handbook/rag-finetuning-and-multimodal.md',
  'book/chapters/ch11-value-and-evaluation.md': 'handbook/value-and-evaluation.md',
  'book/chapters/ch12-governance-and-organization.md': 'handbook/governance-and-organization.md',
  'book/chapters/ch13-human-ai-collaboration-and-work.md': 'handbook/human-ai-collaboration-and-work.md',
  'book/chapters/ch14-ai-dependency-and-resilience.md': 'handbook/ai-dependency-and-resilience.md',
  'book/chapters/ch15-security-and-compliance.md': 'handbook/security-and-compliance.md',
  'book/chapters/ch16-public-cases-and-teaching-scenarios.md': 'handbook/public-cases-and-teaching-scenarios.md',
  'book/chapters/afterword.md': 'handbook/afterword.md',
  'book/appendices/app-a-templates.md': 'appendices/reusable-checklists-and-templates.md',
  'book/appendices/app-b-metrics.md': 'appendices/metrics-and-evaluation.md',
  'book/appendices/app-c-tools.md': 'appendices/tools-and-platforms.md',
  'book/appendices/app-d-sources.md': 'appendices/sources-cases-and-fact-maintenance.md',
  'book/appendices/app-e-author.md': 'appendices/about-the-author.md',
  'book/appendices/app-f-glossary.md': 'appendices/glossary.md',
  'book/appendices/app-g-failure-casebook.md': 'appendices/ai-failure-casebook.md',
  'materials/evidence/README.md': 'evidence/pilot-evidence-pack.md',
  'materials/evidence/UC-CS-001_客户咨询回复试点证据包.md': 'evidence/UC-CS-001_客户咨询回复试点证据包.md',
  'materials/evidence/UC-PROD-001_会议纪要试点证据包.md': 'evidence/UC-PROD-001_会议纪要试点证据包.md',
  'materials/evidence/UC-PROD-001_教学桌面演练记录.md': 'evidence/UC-PROD-001_教学桌面演练记录.md',
  'materials/facts/模型与工具动态事实卡登记册.md': 'facts/model-and-tool-fact-register.md',
  'site/learn/enterprise-ai/index.md': 'learn/enterprise-ai/index.md',
  'site/learn/enterprise-ai/implementation.md': 'learn/enterprise-ai/implementation.md',
  'site/learn/enterprise-ai/minimum-closed-loop.md': 'learn/enterprise-ai/minimum-closed-loop.md',
  'site/learn/enterprise-ai/roi.md': 'learn/enterprise-ai/roi.md',
  'site/learn/ai-agent/index.md': 'learn/ai-agent/index.md',
  'site/learn/ai-agent/governance.md': 'learn/ai-agent/governance.md',
  'site/learn/ai-agent/workflow-vs-agent.md': 'learn/ai-agent/workflow-vs-agent.md',
  'site/learn/ai-reliability/index.md': 'learn/ai-reliability/index.md',
  'site/learn/ai-reliability/output-quality.md': 'learn/ai-reliability/output-quality.md',
  'site/learn/ai-reliability/knowledge-base.md': 'learn/ai-reliability/knowledge-base.md',
  'site/learn/ai-reliability/evaluation.md': 'learn/ai-reliability/evaluation.md'
}

export const pageMeta: Record<string, PageMeta> = {
  'site/about.md': { title: '关于作者 Jace 与本书编撰说明', description: '了解《企业 AI 落地实战手册》作者 Jace 的背景、写作动机、研究方法、内容维护方式与案例证据边界，以及 GitHub 公开作品、引用规范与反馈渠道。' },
  'site/executive-summary.md': { title: '高管执行摘要：企业 AI 落地决策要览', description: '面向 CEO 与业务高管的企业 AI 落地决策摘要：核心论点、90 天节奏、10 条治理铁律、阶段闸门、反证指标与风险签字责任。' },
  'site/quickstart.md': { title: '角色化快速开始：从战略到落地的行动路线', description: '按 CEO、业务负责人、一线员工、知识/技术 Owner 与 AI COE/FDE 角色，拆解企业 AI 落地第一周到第一季度的行动清单。' },
  'site/lightweight-start.md': { title: '企业 AI 轻量启动：小团队如何先跑第一个最小闭环', description: '面向人少预算有限团队的轻量落地路径：用高频小场景、代替账/损失账/验收账与 L0 三项资产决定继续、缩小或停止。' },
  'book/frontmatter/preface.md': { title: '自序：为什么先建运行系统，而不是先换模型', description: '作者自述为何先建运行系统而不是先换模型：从个人提效走向企业级稳定产出的写作初衷、全书证据边界，以及方法论总图与贯穿案例的读法。' },
  'book/frontmatter/ai-strategy-and-alignment.md': { title: '企业 AI 战略与业务对齐：先决定为什么做与不做什么', description: '启动企业 AI 试点前先完成的战略准备：战略内核、业务目标—用例树、暂缓与禁区清单、预算排序，以及内部工作流与对外产品边界声明。' },
  'book/chapters/ch01-why-ai-output-is-unstable.md': { title: '第 1 章：企业 AI 为什么难以稳定产出', description: '企业 AI 落地为什么困难、为什么难以稳定产出？把“模型不够强”改写成任务边界、输入与知识、验证、责任和回退五个可检查条件，识别四类结构性原因。' },
  'book/chapters/ch02-diagnose-your-constraint.md': { title: '第 2 章：自诊断：定位你的真实问题', description: '企业 AI 项目如何启动？先做自诊断：检查业务决定、输入边界、人工接管、流程与数据底座四项阻塞条件，再用四个快扫问题、19 项症状与 8 组根因问题得到行动路由表。' },
  'book/chapters/ch03-calibrate-ai-capabilities.md': { title: '第 3 章：认知校准：AI 的真实能力边界', description: '先用结果容错率、信息完整性、可验证性、行动影响与回退能力五个维度判断 AI 能参与到哪一步，再用四类能力与六类固有局限安排验证与人工边界；模型选型与推理模型比较留作章末工程延伸。' },
  'book/chapters/ch04-from-generation-to-reproducible-workflows.md': { title: '第 4 章：从单次生成到可复现工作流', description: '从 Prompt 到 AI Workflow：判断一项工作应停在单次生成、Skill、固定工作流还是受限 Agent，用最小能力卡写清输入输出、确定性约束、验证、Owner 与回退。' },
  'book/chapters/ch05-data-knowledge-and-context.md': { title: '第 5 章：数据、知识与上下文：稳定产出与 Agent 协作的运行底座', description: '企业 AI 上下文工程与知识管理：先做一包最小上下文，区分探索性材料与正式依据，把资料、权威知识、任务上下文、运行状态、工具结果与持久记忆按生命周期治理。' },
  'book/chapters/ch06-design-a-minimum-closed-loop.md': { title: '第 6 章：场景落地：最小闭环设计', description: '企业 AI 最小闭环与试点设计：首轮先留下用例立项、任务定义、验证与回退三项产出，按后果选择监督方式，写清从探索轨切换受控运行轨的条件与暂停判断。' },
  'book/chapters/ch07-daily-human-ai-collaboration.md': { title: '第 7 章：员工工作方法：人机协作的日常实践', description: '面向一线员工的日常人机协作方法：低风险探索绿灯、任务四象限、三段式协作节奏，以及可直接照用的暂停、拒绝与上报话术和三层自检。' },
  'book/chapters/ch08-scale-use-cases-with-priority.md': { title: '第 8 章：从 1 到 N：多场景扩展与优先级管理', description: '结合机会成本与能力约束排序多场景用例组合，明确 ≥3 用例时从单场景自建转向 AI 网关与共享基建的触发条件。' },
  'book/chapters/ch09-agent-and-automation-governance.md': { title: '第 9 章：Agent 与自动化：决策框架与治理要点', description: '企业 Agent 落地与治理：用六步决策树判断是否需要 Agent，并通过运行合约、状态机、工具调用幂等性、外部检查点、事务补偿与熔断保障可控运行。' },
  'book/chapters/ch10-rag-finetuning-and-multimodal.md': { title: '第 10 章：能力专题：RAG、Agentic retrieval、记忆、微调与多模态的适用判断', description: '先跑稳 Skill 与最小上下文包，按知识规模、运行时信息、长任务状态、模式固化与内容模态五类天花板，判断何时引入 RAG、Agentic retrieval、记忆、微调或多模态。' },
  'book/chapters/ch11-value-and-evaluation.md': { title: '第 11 章：价值评估与评测体系：如何算清 AI 的账', description: '企业 AI ROI 与评测体系：用单位任务全成本 TCO、已实现财务收益与反证式决策卡算清 AI 账，建立人类校准的 LLM-as-a-Judge 与轨迹级 CI 评测门禁。' },
  'book/chapters/ch12-governance-and-organization.md': { title: '第 12 章：让结果长期可靠：评测、治理与组织协同', description: '企业 AI 组织治理与 FDE 交付：用决定权、替补边界与阶段证据判断治理是否真正运行，检查评测是否被激励扭曲，并说清 FDE / AI COE 共创交付的验收、接棒与退出条件。' },
  'book/chapters/ch13-human-ai-collaboration-and-work.md': { title: '第 13 章：人机协同与组织生产方式：从对话辅助到目标受托', description: '从对话辅助演进到目标受托与 Agent 协作网络：以“委托—复核—拥有”分工和目标契约重构组织工作单元，并给出周会纪要用例的前后对比与验证方式。' },
  'book/chapters/ch14-ai-dependency-and-resilience.md': { title: '第 14 章：AI 依赖、韧性与运营准备度', description: '企业 AI 运行治理与故障恢复：用依赖地图、最低服务与人工底座、E0–E3 事件分级、Runbook 与无责复盘，回答 AI 不可用时业务能否继续、谁来接管、如何恢复并复验。' },
  'book/chapters/ch15-security-and-compliance.md': { title: '第 15 章：安全与合规：企业 AI 不可回避的问题', description: '提供企业 AI 落地合规清单，覆盖数据分级、PII 脱敏、供应商与合同核验、中国生成式 AI 暂行办法、内容标识及 OWASP / MCP 安全控制。' },
  'book/chapters/ch16-public-cases-and-teaching-scenarios.md': { title: '第 16 章：公开案例、教学情景与完整案例集', description: '区分公开案例与教学情景的证据责任，提供 Text-to-SQL 受控取数、Coding Agent 变更门禁等示例，按任务定义、规则、样本测试与决策复用控制方法。' },
  'book/appendices/app-a-templates.md': { title: '附录 A：企业 AI 落地清单、模板与机器可读契约', description: '提供 L0 三项基础资产、55 节可直接复用的清单与模板，以及 YAML Skill 卡、工作流与 Agent 合约、JSON Schema 输出约束和 JSONL Golden Set 回归样例。' },
  'book/appendices/app-d-sources.md': { title: '附录 D：来源登记、公开案例与法规标准参照', description: '查阅全书 A–D 级外部来源、公开案例登记册、匿名研究观察边界，以及中美欧 AI 法规与 OWASP 安全标准官方出处。' },
  'book/appendices/app-g-failure-casebook.md': { title: '附录 G：企业 AI 故障与失败案例集（Failure Casebook）', description: '收录 8 类典型故障模式——从条件约束失效、微调适配变窄、Agent 异常调用到客服知识冲突、重复写入与幂等失效、权限与上下文越界，按适用条件、可观察信号、可能根因、受控处置与复验要点检索。' },
  'book/chapters/afterword.md': { title: '后记：从个人提效到企业级稳定产出', description: '重温企业 AI 落地从个人提效走向可复核、可维护、可接管组织能力的演进线，回顾全书方法论要点，并交代局限、后续维护与继续阅读路径。' },
  'book/appendices/app-b-metrics.md': { title: '附录 B：AI 落地常用指标口径与评测方法', description: '查阅一次通过率、实际采用率、端到端耗时、来源可定位率、人工接管率、培训健康度等指标的标准定义、计算口径与复核节奏，附常用评测方法。' },
  'book/appendices/app-c-tools.md': { title: '附录 C：模型、MCP 与工具平台核验指南', description: '按功能范围、数据留存合规、权限动作与退出迁移四维尽调清单，评估大模型 API、网关、RAG 与 MCP 连接器。' },
  'book/appendices/app-e-author.md': { title: '附录 E：关于作者与进一步交流', description: '了解《企业 AI 落地实战手册》的作者背景、工作经历与研究方向，CC BY-NC 4.0 开源协作与引用规范，以及企业诊断、交流与反馈入口。' },
  'book/appendices/app-f-glossary.md': { title: '附录 F：企业 AI 落地与治理术语表', description: '统一查询 Prompt、Skill、工作流合约、上下文包、Agent、Golden Set、NHI 与 Runbook 等全书核心术语定义。' },
  'materials/evidence/README.md': { title: '试点运行证据包总览', description: '查看试点运行证据包如何按“待现场验证”标准记录范围、样本、人工审核、回归结果与移交证据，理解证据包的目录结构、填写方式与验收条件。' },
  'materials/evidence/UC-CS-001_客户咨询回复试点证据包.md': { title: '客户咨询回复（UC-CS-001）：试点证据包', description: '查看高频客户咨询回复草拟用例（UC-CS-001）的 R2 风险边界、Golden Set 样本设计、现场验证任务、验收条件与仍待验证项。' },
  'materials/evidence/UC-PROD-001_会议纪要试点证据包.md': { title: '会议纪要（UC-PROD-001）：试点证据包', description: '查看产品周会纪要提取用例（UC-PROD-001）的试点控制设计、第二使用者复现计划、验收标准，以及仍明确标注待验证的字段与结论。' },
  'materials/evidence/UC-PROD-001_教学桌面演练记录.md': { title: '会议纪要（UC-PROD-001）：教学桌面演练记录', description: '产品周会纪要与待办提取工作流的教学桌面演练记录，逐项走查从立项到评测设计的资产可读性、字段边界、暂停条件与回退路径。' },
  'materials/facts/模型与工具动态事实卡登记册.md': { title: '模型、API 与 MCP 动态事实卡登记册', description: '按版本、端点、留存政策与核验日期登记外部模型、API 平台及 MCP Server 安全边界的可追溯事实卡，供选型、评测与发布前复核。' },
  'site/learn/enterprise-ai/index.md': { title: '企业 AI 落地指南：从工具到组织生产能力', description: '企业 AI 落地专题入口：汇总常见失败原因、五步实施方法、最小闭环设计与 ROI 真实评估口径，按问题直达对应章节、模板与案例。' },
  'site/learn/enterprise-ai/implementation.md': { title: '企业 AI 怎么落地？从工具到组织能力的五步方法', description: '企业 AI 落地不是采购工具或做一次 Demo：按五步方法定位真实约束、设计最小闭环、验证业务价值，再决定扩大、暂停或退役。' },
  'site/learn/enterprise-ai/minimum-closed-loop.md': { title: '企业 AI 最小闭环怎么设计？从试点到生产的完整路径', description: '最小闭环是验证企业 AI 用例的最低成本方式：掌握场景选择标准、任务定义、验证清单、阶段闸门与回退条件，跑通后再扩大范围。' },
  'site/learn/enterprise-ai/roi.md': { title: '企业 AI ROI 怎么算？避免三种“假账”的价值评估方法', description: 'AI ROI 常被高估。用损失账/代替账/验收账及 TCO、已实现收益与容量价值代理口径，算清企业 AI 真实回报。' },
  'site/learn/ai-agent/index.md': { title: '企业 AI Agent 落地指南：治理、评测与人工接管', description: '企业 AI Agent 的价值来自受控编排而非盲目自主。理解 Agent 适用条件、运行合约与最小权限治理要点。' },
  'site/learn/ai-agent/governance.md': { title: 'AI Agent 如何治理？权限、上下文、工具与人工接管', description: 'AI Agent 治理不等于事后审核。用运行合约、最小权限、状态机白名单、预算熔断与人工接管让 Agent 安全可控。' },
  'site/learn/ai-agent/workflow-vs-agent.md': { title: 'AI Agent 和 AI 工作流有什么区别？什么时候才需要 Agent', description: '先固定工作流，再评估 Agent：理解两种技术形态的控制边界、状态与工具要求，避免为“更智能”增加不必要的复杂度与失败传播。' },
  'site/learn/ai-reliability/index.md': { title: 'AI 输出质量与稳定产出指南：让结果可复核、可维护', description: 'AI 输出不稳定通常不是模型问题：从任务定义、知识治理、上下文工程、验证清单与回退路径定位根因，建立可复核、可维护的稳定产出。' },
  'site/learn/ai-reliability/output-quality.md': { title: 'AI 输出不稳定怎么办？定位与修复的四层检查', description: 'AI 输出时好时坏？按任务定义、数据与知识、工作流与治理评测四层定位根因，用验证清单、代表性样本、人工接管与回退机制稳定结果。' },
  'site/learn/ai-reliability/knowledge-base.md': { title: '企业 AI 知识库怎么建设？为什么“把文档丢进 RAG”不够', description: '企业知识库稳定产出的前提是 Owner、版本与来源治理，而非检索技术：先建最小上下文包，再按需引入 RAG 与知识更新机制。' },
  'site/learn/ai-reliability/evaluation.md': { title: 'AI 效果怎么评测？从一次通过率到真实价值的三级指标', description: 'AI 评测先定义“好”再测量。用验证清单、Rubric、实际采用率与运行证据区分“通过检查”和“被业务采用”。' }
}

export function routeForSource(source: string): string {
  const rewritten = pageRoutes[source] ?? source
  const withoutExtension = rewritten.replace(/\.md$/, '')
  return withoutExtension === 'index' ? '/' : `/${withoutExtension.replace(/\/index$/, '')}`
}
