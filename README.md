# 企业 AI 落地实战手册

> 从最小闭环到可复核、可维护、可接管的运行系统。

面向业务、交付、治理与工程团队的开源实战手册，讨论如何在明确的业务边界、人工责任和风险控制下，把 AI 从个人提效推进为稳定产出。

[在线阅读](https://handbook.sanage.xyz/) · [下载 PDF](https://handbook.sanage.xyz/download) · [更新与版本说明](https://handbook.sanage.xyz/updates) · [GitHub 仓库](https://github.com/betta-labs/ai-stable-output-handbook)

**工作版本**：v3.0.0 · **许可**：CC BY-NC 4.0

> 内容边界：本仓库提供方法、模板与教学示例。除明确标注为受控运行证据的文件外，内容不构成效果承诺或生产验收结论；公开案例只支持其来源记载的有限事实。

## 核心内容

手册共 16 章、7 个附录，按六个部分组织：

- **认知与诊断**：战略对齐、自诊断与 AI 能力边界。
- **方法与基础**：可复现工作流、数据、知识与上下文。
- **执行与落地**：最小闭环、日常人机协作与多场景扩展。
- **进阶决策**：Agent 治理，以及 RAG、微调与多模态的适用判断。
- **度量与治理**：价值评估、组织协同、韧性与安全合规。
- **案例与收束**：公开案例、教学情景与后记。

附录 A 提供 55 节可复用清单与模板，附录 F 统一术语，附录 G 收录 8 类 AI 故障模式；仓库另提供 [JSON Schema 契约](schemas/README.md)、[读者验证包](validation/README.md)与可追溯的案例和事实资产。

## 阅读入口

- **不知道问题卡在哪**：从[从问题开始](start.md)进入，再按诊断结果前往对应章节。
- **知道自己承担什么角色**：查看[角色化快速开始](quickstart.md)。
- **想集中了解一个主题**：从[专题指南](learn/enterprise-ai/index.md)进入企业落地、Agent 治理或输出质量专题。
- **负责组织级投入**：先读[开篇：战略与业务对齐](01-开篇-企业AI战略与业务对齐.md)与[高管执行摘要](executive-summary.md)。

### 更短的入口：六类焦虑与轻量启动

如果团队人少、预算有限，或你正被“老板要求上 AI”“员工不用”“账算不清”这类问题困扰，可先[按六类焦虑分流](start.md)，或直接进入[轻量启动](lightweight-start.md)判断第一个高频场景是否值得继续。

## 本地开发

需要 Node.js ≥ 20.19 与 pnpm 10。

```bash
corepack enable
pnpm install
pnpm docs:dev
```

常用命令：

| 命令 | 用途 |
| --- | --- |
| `pnpm verify` | 运行内容、Schema、验证包、构建与站点校验 |
| `pnpm lint:content` | 检查 Markdown 链接与内容规则 |
| `pnpm lint:schemas` | 校验 JSON Schema、样例与附录 A 的一致性 |
| `pnpm lint:validation` | 检查读者验证包完整性 |
| `pnpm generate:og` | 重新生成分组社交分享图 |

站点使用 VitePress 直接渲染仓库 Markdown，页面路由、标题与摘要集中在 `.vitepress/page-meta.ts`，SEO/GEO 产物在构建时生成。推送到 `main` 后由 GitHub Actions 自动部署到 GitHub Pages；部署配置见 [`.github/workflows/deploy-docs.yml`](.github/workflows/deploy-docs.yml)。

## 仓库结构

```text
.
├── 00-自序.md … 24-后记-*.md   # 正文、附录与后记（Markdown 为唯一内容真源）
├── book/                        # Typst + Pandoc 印刷级 PDF 构建
├── cases/ evidence/ facts/      # 案例、试点证据与动态事实卡
├── learn/                       # 按问题组织的专题
├── schemas/                     # 机器可读契约与可校验样例
├── validation/                  # T1–T5 读者验证包
├── scripts/                     # 内容、契约与站点校验脚本
├── .vitepress/                  # 站点配置、页面元信息与主题
└── public/                      # 图标、robots.txt 与分享图
```

## 参与和反馈

欢迎通过 Issue 或 Pull Request 提交可复核的修订建议：

- 事实、法规、案例与数据变更请附来源、日期与适用范围。
- 教学情景须明确标注为非企业事实；不要在仓库中提交真实客户、员工或未公开业务数据。
- 修改内容或模板后，请先运行 `pnpm verify`，并同步检查相关契约与附录。

## 许可

本仓库内容采用 [CC BY-NC 4.0（署名—非商业性使用 4.0 国际）](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans) 许可，详见 [LICENSE](LICENSE)。转载请注明作者与出处；出版、培训、付费内容等商业用途须事先获得授权。
