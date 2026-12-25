# 企业 AI 落地实战手册

> 从最小闭环到可复核、可维护、可接管的运行系统。

面向业务、交付、治理与工程团队的开源实战手册，讨论如何在明确的业务边界、人工责任和风险控制下，把 AI 从个人提效推进为稳定产出。

[在线阅读](https://handbook.sanage.xyz/) · [下载与引用](https://handbook.sanage.xyz/download) · [更新与版本说明](https://handbook.sanage.xyz/updates) · [GitHub Releases](https://github.com/betta-labs/enterprise-ai-handbook/releases)

**工作版本**：v3.0.0 · **书稿许可**：CC BY-NC 4.0 · **代码许可**：MIT

> 内容边界：本仓库提供方法、模板与教学示例。除明确标注为受控运行证据的文件外，内容不构成效果承诺或生产验收结论；公开案例只支持其来源记载的有限事实。

## 目录与入口

- **不知道问题卡在哪**：从[从问题开始](site/start.md)进入，再按诊断结果前往对应章节；团队人少可从[轻量启动](site/lightweight-start.md)开始。
- **知道自己承担什么角色**：查看[角色化快速开始](site/quickstart.md)。
- **想集中了解一个主题**：从[专题指南](site/learn/enterprise-ai/index.md)进入企业落地、Agent 治理或输出质量专题。
- **负责组织级投入**：先读[开篇：战略与业务对齐](book/frontmatter/ai-strategy-and-alignment.md)与[高管执行摘要](site/executive-summary.md)。
- **书稿正文**：位于 [`book/`](book/)，16 章正文与 7 个附录按 [`book/book.yaml`](book/book.yaml) 排序，Markdown 是唯一内容真源。
- **模板与资产**：从[模板总览](site/templates.md)进入，附录 A 收录 55 节可复用模板与清单；机器可读契约见 [schemas/](schemas/README.md)，读者验证包见 [validation/](validation/README.md)。

## 仓库结构

```text
.
├── README.md  LICENSE  LICENSE-CODE  package.json  pnpm-lock.yaml
├── .github/            工作流与发布前人工清单
├── .vitepress/         站点配置、页面元信息与主题
├── public/             站点静态资源
├── book/               书稿，唯一正文来源
│   ├── book.yaml       目录与顺序
│   ├── frontmatter/    自序、开篇
│   ├── chapters/       ch01 … ch16、afterword
│   ├── appendices/     app-a … app-g
│   └── images/         插图
├── site/               只属于网站的页面
│   ├── index.md  start.md  templates.md  download.md …
│   ├── cases/
│   └── learn/
├── materials/          配套材料：evidence/、facts/
├── schemas/            机器可读契约与可校验样例
├── validation/         读者验证任务
├── scripts/            校验与生成脚本
└── tools/pdf/          Typst + Pandoc 印刷级 PDF 构建
```

## 本地构建与校验

```bash
pnpm install
pnpm docs:dev            # 本地预览站点
pnpm verify              # 链接、schema、验证包、站点构建与站点校验
bash tools/pdf/build.sh  # 构建 PDF（需要 typst、pandoc 与 python3）；产物在 tools/pdf/dist/
```

站点由 VitePress 构建，`.vitepress/` 与 `public/` 保留在仓库根目录；PDF 不随仓库分发，通过 GitHub Releases 下载。

## 参与和反馈

欢迎通过 Issue 或 Pull Request 提交可复核的修订建议：

- 事实、法规、案例与数据变更请附来源、日期与适用范围。
- 教学情景须明确标注为非企业事实；不要在仓库中提交真实客户、员工或未公开业务数据。
- 修改内容或模板后，请先运行 `pnpm verify`，并在发布前对照[发布前人工清单](.github/publish-checklist.md)。

## 许可

- **书稿内容**（`book/`、`site/`、`materials/` 下的正文、模板、图表与案例）：[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans)，商业用途须事先获得授权，详见 [LICENSE](LICENSE)。
- **代码与脚本**（`scripts/`、`.vitepress/`、`.github/`、`tools/`、`package.json` 等）：[MIT](LICENSE-CODE)。
