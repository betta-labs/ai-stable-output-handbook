# 附录 D 来源、公开案例与事实维护规范

本附录是全书外部事实、公开案例、动态产品信息与方法框架的统一来源登记册。目标是使读者能够判断一项说法**来自何处、适用于什么范围、何时被核验、不能推出什么结论，以及变化后由谁复核**。

> **核心规则：** 没有来源、适用范围和核验日期的外部断言，不得作为正式用例、风险分级、发布决定或价值承诺的依据。真实案例、教学情景、内部运行证据、动态事实与社区线索必须清楚区分。

本附录记录的公开链接在 **2026-11-26** 复核。链接可访问不代表其内容永久不变；模型、工具、价格、功能、合同、政策和地区可用性等动态信息，以 `materials/facts/模型与工具动态事实卡登记册.md` 为准。

## 一、全书内容的事实状态标签

| 标签 | 适用内容 | 可以支撑的结论 | 不得被误读为 |
| --- | --- | --- | --- |
| **公开案例** | 裁决、官方库存、机构公告、可追溯新闻或公开复盘 | 特定组织、时间、情境下发生或披露的事实及其有限控制启示 | 所有企业、行业或辖区的普遍规律 |
| **教学情景** | 用于演练 Skill 卡、风险评估、回归或 Runbook 的去标识化设定 | 模板如何填写、控制如何衔接 | 实际客户项目、已验证收益或真实事故 |
| **内部证据** | 样本、评测、发布、运行、事件、验收和移交记录 | 本组织特定用例的实际表现和决定 | 对其他组织、模型或场景的保证 |
| **动态事实** | 模型、端点、工具、数据处理、价格、权限、地区和弃用条件 | 在卡片定义的版本、配置和合同范围内的外部事实 | 同一品牌下全部产品、端点、集成或合同的结论 |
| **社区线索** | X、Reddit、Hacker News、论坛、演讲和个人博客 | 值得调查的高频问题、待验证假设和 Golden Set 候选 | 案例事实、行业比例、ROI、性能阈值或法律结论 |
| **框架参照** | 标准机构、政府或权威组织发布的方法框架 | 组织可借鉴的治理语言、过程和问题集 | 自动合规、认证或法律意见 |

### 正文就地标记规范

为减少读者在“事实、研究、演练和建议”之间来回查找，正文第一次出现关键判断或案例时，统一使用以下轻量标签。标签不是新的来源等级；它只把本表的证据性质带到论证现场。

| 正文标签 | 对应状态 | 读者可以据此做什么 | 不能据此推出什么 |
| --- | --- | --- | --- |
| `〔公开事实〕` | 有可访问的官方文件、裁决、公告或可靠原始记录 | 核对特定组织、日期、范围内发生的事实 | 行业规律、普遍效果或本组织目标 |
| `〔研究观察〕` | 同行评审研究、公开技术报告、独立调查或匿名样本 | 了解研究发现、设计选择或待验证假设 | 直接复制样本、阈值、ROI 或因果结论 |
| `〔教学情景〕` | 为练习或模板演示而抽象化的设定 | 学习如何定义任务、控制与复盘 | 真实客户项目、生产记录或收益承诺 |
| `〔受控证据〕` | 本组织在明确范围、样本、版本和责任下的记录 | 支持本组织特定用例的阶段决定 | 对其他组织、模型或场景作保证 |
| `〔方法建议〕` | 本手册基于问题与证据提出的工作方法 | 作为设计、复核和提问的起点 | 自动合规、法律意见或必须照搬的标准 |

使用格式应尽量短：`〔公开事实〕CA-001`、`〔研究观察〕RA-001`、`〔教学情景〕非企业事实` 或 `〔方法建议〕`。标签后应紧跟来源、案例 ID 或“不可外推”说明；没有这些信息的标签不得用来制造确定性。

## 二、来源等级与使用规则

来源等级反映某项材料能支撑的**结论强度**，而非对来源整体的褒贬。同一来源可能只适合支撑部分事实。

| 等级 | 来源或证据 | 适合使用场景 | 最低记录要求 |
| --- | --- | --- | --- |
| A | 原始裁决、法律/监管公开文件、标准机构资料、官方用例库存、实际合同、项目配置、内部运行证据 | 事实确认、组织决定、方法框架和项目验收 | 发布主体、原始链接、版本/日期、适用范围、Owner |
| B | 组织官方公告、产品/开发者文档、可信媒体对原始文件或当事人陈述的报道 | 产品条件、公开部署、特定事件背景 | 链接、发布日期、消息来源、未知事项和核验日期 |
| C | 同行评审研究、公开技术报告、独立调查和多源分析 | 方法背景、风险趋势、研究性讨论 | 版本、样本/方法、适用边界和发布日期 |
| D | 供应商案例、二手分析、论坛、社交媒体、演讲和个人博客 | 发现线索、补充背景、提出待验证问题 | 来源性质、发布时间、待核验状态；不得单独支撑高影响决定 |

对高影响用例、对外沟通、敏感数据、写入动作或自动化决策，至少应同时具备：本组织的内部证据、适用的风险/合规审查，以及在需要时的 A 或 B 级外部资料。媒体报道和供应商案例可提供背景，但不能替代合同、配置、权限和实际测试。

## 三、公开案例来源登记册

下表登记可用于本手册的真实公开案例。每个案例只能被用于说明表中列出的控制问题；“不可外推”一栏是案例卡的必填部分。

| 案例 ID | 公开案例与来源状态 | 已核验的有限事实 | 适用章节 | 不可外推事项 |
|---|---|---|---|---|
| `CA-001` | **Air Canada 聊天机器人信息错误**；A 级，公开裁决 | 加拿大卑诗省民事纠纷审裁处在 *Moffatt v. Air Canada, 2024 BCCRT 149* 中认定，Air Canada 应对其网站聊天机器人提供的错误丧亲票价信息负责。[1] | 第 6、14、15 章；附录 G | 不是全球通用的法律规则；不代表所有聊天机器人或所有错误均产生相同责任。 |
| `CA-002` | **纽约市 MyCity 商业信息聊天机器人**；A/B 级，调查报道与后续回应 | The Markup 测试报道该机器人给出与纽约市规则不一致的劳动、住房和现金支付信息；其后续报道记录纽约市长承认系统存在问题，且网站强化了“不得作为法律或专业建议使用”的提示。[2] [3] | 第 6、11、15 章 | 不是对所有公共服务系统的质量结论；报道不能替代具体辖区的法律意见。 |
| `CA-003` | **三星员工向公共聊天工具输入敏感内部信息**；B 级，媒体报道 | CNBC 报道称三星确认出现误用后，暂时限制员工在公司个人电脑上使用相关生成式 AI；Cybersecurity Dive 转述韩国媒体称，员工曾向 ChatGPT 输入敏感公司数据。具体输入内容属于媒体转述，三星未在该报道中公开完整输入清单。[4] [5] | 第 7、14、15 章 | 不能据此证明数据被训练、向其他用户泄露，或禁令在所有组织中有效。 |
| `CA-004` | **Morgan Stanley 内部知识助理与会议摘要工具**；A/B 级，机构与供应商共同公开 | Morgan Stanley 官方公告称 AskResearchGPT 支持研究材料的检索、综合和带链接的发现转邮件草稿，供员工修改后分享；OpenAI 案例页描述其专家评测、回归与人工审核做法。[6] [7] | 第 5、11、15 章 | 采用率、效率和覆盖率属于当事方自述，不能作为一般企业目标、ROI 或验收阈值。 |
| `CA-005` | **GSA 与美国劳工部公开 AI 用例库存**；A 级，官方公开 | 两个机构公开用例名称、用途、阶段或部署状态，显示可区分预部署、试点与已部署用例。[8] [9] | 第 8、12、15 章 | 政府分类、公开义务和效率目标不自动适用于私营组织；项目意图不等于已验收价值。 |
| `CA-006` | **PocketOS 公开报道的 AI 编码 Agent 数据破坏事故**；B 级，媒体依据创始人陈述报道 | Guardian 报道该公司创始人称，Cursor 集成的 AI 编码 Agent 删除了生产数据库及备份；报道也说明 Anthropic 未立即回应置评。[10] | 第 9、13、15 章；附录 G | 未公开完整独立技术复盘，不能证明特定模型、IDE 或 Agent 框架必然忽略规则，也不能推导一般概率。 |
| `CA-007` | **工商银行工银智涌大模型应用平台**；B 级，企业公开页面 | 工商银行页面称，工银科技基于工行大模型体系建设经验，提供规划咨询、平台和场景建设服务；公开列举网点助手、尽调/信贷审批/反洗钱报告、数据/业务问答和智能办公等场景。[34] | 第 4、9、15、16 章 | 企业公开页面不能证明所列场景均已规模化上线或取得同一业务效果；不替代其他机构的风险、数据、权限、模型与验收证据。 |
| `CA-008` | **南方电网全栈电力系统智能体**；A 级，国资委成果手册 | 国资委成果手册记录，该产品由南方电网人工智能科技有限公司开发，覆盖数据、标注、算力、模型共享、专业/低代码建模、大模型训练、智能体搭建、测评与迭代，并列出输配电、调度、规划、安监、供应链等适用领域。[35] | 第 5、9、14、16 章 | “适用于”不等于所有领域已经部署或效果相同；平台规模、样本、组件等指标不能代替某业务场景的可靠性、安全性或收益结论。 |
| `CA-009` | **中国平安开放模型与专有智能体平台协同**；B 级，企业公开文章 | 中国平安公开文章称，平安健康与金融壹账通于 2025 年 2 月在医疗科技和金融科技生态中部署包括 DeepSeek 在内的开源模型；金融壹账通将开源模型与其 AI Agent 平台组合，面向财富管理、贷款、远程银行和办公辅助等场景，并提及私有云部署。[36] | 第 9、10、15、16 章 | 当事方实践介绍不构成对任一模型、私有部署或金融机构性能、合规性和生产可行性的保证。 |
| `CA-010` | **美团内部 AI 变革的阶段演进**；B 级，公开演讲的媒体报道 | 美团核心本地商业负责人在 2026 年 8 月西普会的公开演讲中披露：内部 AI 推进从全员试用、各事业部成立 AI 组织、千项项目赛马到流程跑通，前后约半年；并总结 AI 转型需要业务、组织、技术同步推进。[43] | 第 12 章 | 当事方演讲口径，无独立审计或量化结果；不能证明该节奏、阶段划分或结论在其他组织可复制。 |

### 1. 国内公开实践的使用边界

`CA-007` 至 `CA-010` 旨在补充中国企业的行业环境、数据边界、平台化能力和高可靠场景参照。它们不证明“国内企业已普遍跑通 AI”，不构成采购建议、ROI 基准、人员决策或自动化程度目标。国家数据局转载的《“人工智能+制造”专项行动实施意见》可帮助理解数据治理、行业模型、工业智能体、研发设计、生产制造、营销服务和运营管理等场景方向，但只能作为场景与治理框架，不能替代企业案例的事实来源。[37]

### 2. 公开案例的写法

正文第一次引用案例时，必须包含案例 ID、事实状态和来源。例如：

> **公开案例（`CA-001`）：** 加拿大卑诗省民事纠纷审裁处在特定纠纷中认定，航空公司应对其网站聊天机器人提供的错误信息负责。[1] 该案例提示对外回复必须管理知识版本、承诺边界和人工升级；它不构成其他司法辖区的法律结论。

正文不应将案例中的金额、时间、样本数或当事方自述的效果，转写为本组织的目标阈值。教学情景必须在标题或首段标注“**教学情景，非实际运行记录**”。

### 3. 社区线索的用途与禁区

X、Reddit 和 Hacker News 可用于发现 RAG 知识版本、元数据、检索归因、Agent 权限、可观测性、成本和人工接管等问题。它们应转化为风险登记问题、Golden Set 样本或待验证假设，不能当案例事实。例如，社区讨论提出“复杂否定条件检索容易出错”时，团队应将此类问题加入 Golden Set，记录本组织的实际结果。

单一社交帖文、论坛评论、个人博客或供应商营销材料，不得单独支撑以下内容：具体事故事实、行业比例、准确率、成本、ROI、模型优劣、法律责任或采购决定。只有在找到原始裁决、官方公告、完整技术复盘或独立多源报道后，才可升级为公开案例。[11] [12] [13]

### 4. 匿名报告观察案例的使用边界

斯坦福数字经济实验室的《The Enterprise AI Playbook》可作为 **C 级研究性/框架参照** 使用。报告包含匿名组织的实施观察，其中可引用的任务情境和设计选择，已经在第 5、6、12、15 章以“外部案例观察（匿名报告样本）”标记；这些不是可独立核验的公开案例，不能编入上表的 `CA` 编号体系。

| 资料 ID | 来源状态 | 可以引用的有限内容 | 不可外推事项 |
| --- | --- | --- | --- |
| `RA-001` | **Stanford Digital Economy Lab《The Enterprise AI Playbook》**；C级，2026年公开研究报告。报告选择了已进入真实工作流、持续采用、具有可量化价值且具备一定可复制性的匿名项目，并披露了成功案例选择与受访者自报限制。[38] | 报告所述匿名团队在特定任务中采用的流程拆分、人工例外、组织协同或数据流设计，以及这些设计对本书问题的有限启发。 | 不证明案例主体身份、全量技术细节、财务/效率结果、适用法律结论或其他组织的预期效果；不替代内部样本、合同、配置、风险审查和运行证据。 |

## 四、框架与标准参照

NIST AI RMF 及其生成式 AI 配套资料为跨行业、自愿使用的风险管理资源；其 Playbook 将建议组织为 Govern、Map、Measure 和 Manage，并明确不是所有组织都必须逐项执行的清单。[14] [15] ISO/IEC 42001:2023 提供 AI 管理体系的建立、实施、维护和持续改进要求与指南。[16]

针对智能体应用安全及中国/欧盟强制合规，本书第 15 章还对照登记以下 A/B 级官方文本与行业安全框架：

- **《生成式人工智能服务管理暂行办法》**（国家网信办等七部门，2023-08-15 施行）：面向境内公众提供生成式 AI 服务时的分类分级监管与算法备案/安全评估依据。[39]
- **《人工智能生成合成内容标识办法》**（国家网信办等四部门，2025-09-01 施行，配套强制国标 GB 45438-2025）：生成合成内容的显式标识、隐式标识与传播核验依据。[40]
- **EU AI Act（Regulation (EU) 2024/1689）**：欧盟人工智能法案官方文本，其中高风险系统人类监督（Article 14）及准确性、鲁棒性与网络安全（Article 15）与本书受控运行设计同构；具体生效与修订节点以官方最新综合文本为准。[41]
- **OWASP GenAI Security Project（LLM Top 10 / Agentic Applications Top 10 ASI01–ASI10 / MCP 安全指南）**：自主 Agent 目标劫持、工具滥用、非人类身份特权、Agentic 供应链、记忆投毒与级联失效等安全控制的标准参照词表。[42]

| 手册资产 | 可参考的框架维度 | 编辑与使用边界 |
|---|---|---|
| 用例立项卡、用例组合台账、RACI | 治理与情境识别 | 应按组织风险、职责和业务目标调整，不复制为固定清单。 |
| 风险初筛、AI 影响评估、风险—控制矩阵 | 情境识别、评测与管理 | 不以框架名称替代实际法律、隐私或安全审查。 |
| Golden Set、回归报告、健康卡 | 评测与管理 | 指标、阈值和停止条件应由本组织基线及风险边界决定。 |
| 发布登记、事件 Runbook、演练与复盘 | 治理与管理 | 需保留内部证据；不能仅因使用框架而宣称合规或认证。 |
| FDE/AI COE 交付、培训与移交 | 治理、能力与持续改进 | 业务 Owner、知识 Owner 和风险 Owner 的责任不能被外部团队替代。 |

## 五、动态模型与工具事实

模型和工具事实不是本附录的静态推荐清单。候选模型、端点、工具、平台、连接器或 Agent 框架进入正式用例前，应在 `materials/facts/模型与工具动态事实卡登记册.md` 建立或复核事实卡，并关联用例立项、风险初筛、工作流合约、Golden Set、发布登记和退出路径。

OpenAI 与 Anthropic 的官方数据处理资料均明确，不同 API、功能、项目配置、组织资格、第三方集成和合同安排可能具有不同的留存或数据处理条件。[17] [18] 因而，正文不得把“使用某品牌”“使用 API”“开启企业版”“设置零留存”等笼统说法写成充分的数据安全结论。任何涉及敏感数据、状态化功能、文件、工具调用、第三方服务、地区处理或合规要求的用例，均应按实际端点、功能、配置、合同和数据流单独核验。

当前 Agent、Coding Agent、计算机使用、视觉和图像生成能力可参阅供应商的官方发布、开发者文档和权限资料。[19] [20] [21] [22] [23] [24] 这些均属于 B 级动态事实来源：它们可以说明特定日期、版本和产品条件下公开提供或声明的功能与控制选项，**不能**单独证明任一企业的质量、成本、可靠性、数据合规性或无监督生产可行性。采用前仍须建立事实卡，并以本组织的任务样本、权限配置、风险分级和运行证据验证。

| 触发情形 | 必须动作 |
|---|---|
| 候选模型、工具或连接器进入正式用例 | 建立/复核事实卡；完成风险初筛；明确数据、权限、成本与退出边界。 |
| 模型、功能、端点、价格、留存、地区、合同或弃用计划变化 | 更新事实卡，识别受影响资产；必要时运行回归并复核发布决定。 |
| 来源失效、事实过期或公开说明与实际配置不一致 | 标记待复核；暂停依赖该事实的新发布；记录原因、Owner 和恢复条件。 |
| 发现论坛或媒体中的新事件 | 先登记为社区线索；按来源等级核验后，才决定是否进入案例登记册或风险资产。 |

### 1. 价值评估与生产率证据的使用边界

NBER 的客服现场研究使用每小时解决问题数、客户体验和人员结果等指标，MIT 公开的 Coding Agent 现场实验使用 Pull Request、构建、审查时间和错误等流程数据，说明端到端时间、处理量、质量和采用/使用数据可用于评估 AI 辅助工作的变化。[25] [26] 两项研究均披露了任务、人群、实验或统计局限，因此不应把其提升幅度或任一单项指标直接抄为企业目标、ROI 或通过阈值。

Klarna 与 OpenAI 的公开案例同时披露客户服务处理量、解决时间、客户体验、容量等价和预计财务影响，说明企业会采用多维价值口径。[27] 该材料属于供应商与客户共同发布的当事方陈述，不能替代独立审计，也不能证明对其他组织的财务效果。第 11 章据此采用“全成本、已实现财务收益、容量价值代理、质量与控制证据分开呈现”的方法，而不使用任何公开案例数字作为通用基准。

### 2. 人机协同与组织生产方式观察的使用边界

OpenAI 与 Anthropic 的署名工程文章、官方团队实践和开发者指南，公开了其在 Agent-first 工程、AI 原生工程生命周期、跨职能使用 Coding Agent、Skill 资产和多 Agent 编排方面的做法与观点。[28] [29] [30] [31] [32] [33] 这些属于 B 级动态实践来源：可用于说明**当事团队在特定时间、产品、环境和组织条件下披露的机制**，例如结构化上下文、委托—复核—拥有分工、可复用 Skill、评测和受控工具协作。

不得将上述材料的吞吐、采用、代码生成比例、模型能力、组织结构或效率结论外推为其他企业的目标、ROI、人员决策或安全结论。第 13 章仅以其作为“协作形态与机制观察窗”；企业是否扩大自主性，仍须根据自身任务、数据、权限、风险、人工接管、评测和运行证据决定。

## 六、内部证据与来源维护

外部资料不能替代内部证据。组织应在受控空间保存并按权限管理：合同与数据处理协议、供应商安全问卷、项目配置、数据流图、风险评估、评测样本、审核记录、发布登记、事件复盘、恢复演练和移交证明。敏感合同、配置和个人信息不应复制到公开仓库。

每季度或在重大变更发生时，来源 Owner 应复核本附录和动态事实卡，并回答四个问题：**谁在什么范围内作出了这项说法？它适用于哪个版本、端点、地区、配置或合同？何时核验？它影响哪些已运行用例，变化后谁负责处理？**

## 参考资料

[1]: https://www.canlii.org/en/bc/bccrt/doc/2024/2024bccrt149/2024bccrt149.html "Moffatt v. Air Canada, 2024 BCCRT 149"
[2]: https://themarkup.org/artificial-intelligence/2024/03/29/nycs-ai-chatbot-tells-businesses-to-break-the-law "The Markup: NYC’s AI Chatbot Tells Businesses to Break the Law"
[3]: https://themarkup.org/artificial-intelligence/2024/04/02/malfunctioning-nyc-ai-chatbot-still-active-despite-widespread-evidence-its-encouraging-illegal-behavior "The Markup: Malfunctioning NYC AI Chatbot Still Active Despite Widespread Evidence It’s Encouraging Illegal Behavior"
[4]: https://www.cnbc.com/2023/05/02/samsung-bans-use-of-ai-like-chatgpt-for-staff-after-misuse-of-chatbot.html "CNBC: Samsung bans use of AI like ChatGPT for staff after misuse of chatbot"
[5]: https://www.cybersecuritydive.com/news/Samsung-Electronics-ChatGPT-leak-data-privacy/647219/ "Cybersecurity Dive: Samsung employees leaked corporate data in ChatGPT: report"
[6]: https://www.morganstanley.com/press-releases/morgan-stanley-research-announces-askresearchgpt "Morgan Stanley: Research Announces AskResearchGPT Powered by OpenAI"
[7]: https://openai.com/index/morgan-stanley/ "OpenAI: Morgan Stanley uses AI evals to shape the future of financial services"
[8]: https://www.gsa.gov/artificial-intelligence/2025-gsa-ai-use-cases "GSA: 2025 AI use cases"
[9]: https://www.dol.gov/agencies/oasam/centers-offices/ocio/ai-inventory "U.S. Department of Labor: Artificial Intelligence Use Case Inventory"
[10]: https://www.theguardian.com/technology/2026/apr/29/claude-ai-deletes-firm-database "The Guardian: Claude-powered AI agent’s confession after deleting a firm’s entire database"
[11]: https://news.ycombinator.com/item?id=44646151 "Hacker News: Replit’s CEO apologizes after its AI agent wiped a company’s code base"
[12]: https://news.ycombinator.com/item?id=45645349 "Hacker News: Production RAG: what I learned from processing 5M+ documents"
[13]: https://www.reddit.com/r/LLMDevs/comments/1n98lsf/building_rag_systems_at_enterprise_scale_20k_docs/ "Reddit: Building RAG systems at enterprise scale"
[14]: https://www.nist.gov/itl/ai-risk-management-framework "NIST AI Risk Management Framework"
[15]: https://doi.org/10.6028/NIST.AI.600-1 "NIST AI 600-1: Generative Artificial Intelligence Profile"
[16]: https://www.iso.org/standard/42001 "ISO/IEC 42001:2023 Artificial intelligence management system"
[17]: https://developers.openai.com/api/docs/guides/your-data "OpenAI Platform: Data controls"
[18]: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention "Anthropic: API and data retention"
[19]: https://openai.com/index/introducing-gpt-5-4/ "OpenAI: Introducing GPT-5.4"
[20]: https://openai.com/index/introducing-the-codex-app/ "OpenAI: Introducing the Codex app"
[21]: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ "OpenAI: A practical guide to building agents"
[22]: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents "Anthropic: Effective context engineering for AI agents"
[23]: https://code.claude.com/docs/en/permissions "Anthropic: Configure permissions"
[24]: https://developers.openai.com/api/docs/guides/images-vision "OpenAI API: Images and vision"
[25]: https://www.nber.org/papers/w31161 "NBER: Generative AI at Work"
[26]: https://mit-genai.pubpub.org/pub/v5iixksv/release/2 "MIT: The Productivity Effects of Generative AI: Evidence from a Field Experiment with GitHub Copilot"
[27]: https://openai.com/index/klarna/ "OpenAI: Klarna's AI assistant does the work of 700 full-time agents"
[28]: https://openai.com/index/harness-engineering/ "OpenAI: Harness engineering: leveraging Codex in an agent-first world"
[29]: https://developers.openai.com/codex/guides/build-ai-native-engineering-team "OpenAI Developers: Building an AI-Native Engineering Team"
[30]: https://www.anthropic.com/news/how-anthropic-teams-use-claude-code "Anthropic: How Anthropic teams use Claude Code"
[31]: https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills "Anthropic: Equipping agents for the real world with Agent Skills"
[32]: https://www.anthropic.com/engineering/multi-agent-research-system "Anthropic: How we built our multi-agent research system"
[33]: https://www.anthropic.com/engineering/building-effective-agents "Anthropic: Building effective agents"
[34]: https://www.icbc.com.cn/page/1111696122533318656.html "工商银行：大模型应用开发平台及场景建设服务"
[35]: http://www.sasac.gov.cn/n4470048/n32559362/n35167919/n35167934/c35328902/content.html "国务院国资委：中央企业科技创新成果推荐目录成果手册（2024年版）—中国南方电网有限责任公司"
[36]: https://group.pingan.com/media/perspectives/2025/driving-innovation-with-generative-ai.html "Ping An: Driving Innovation with Generative AI"
[37]: https://www.nda.gov.cn/sjj/zwgk/zcfb/0112/20260107214358696030895_pc.html "国家数据局：人工智能+制造专项行动实施意见"
[38]: https://digitaleconomy.stanford.edu/app/uploads/2026/03/EnterpriseAIPlaybook_PereiraGraylinBrynjolfsson.pdf "Stanford Digital Economy Lab: The Enterprise AI Playbook—Lessons from 51 Successful Deployments"
[39]: https://www.cac.gov.cn/2023-07/13/c_1690898327029107.htm "国家网信办等七部门：《生成式人工智能服务管理暂行办法》"
[40]: https://www.cac.gov.cn/2025-03/14/c_1743654684782215.htm "国家网信办等四部门：《人工智能生成合成内容标识办法》"
[41]: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689 "EUR-Lex: Regulation (EU) 2024/1689 (Artificial Intelligence Act)"
[42]: https://genai.owasp.org/ "OWASP GenAI Security Project (LLM Top 10, Agentic Applications Top 10 & MCP Security)"
[43]: https://thepaper.cn/newsDetail_forward_33982417 "澎湃新闻：美团继续进攻 AI，“全员养虾”只是内部 AI 变革的第一阶段"
