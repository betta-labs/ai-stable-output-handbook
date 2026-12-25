// metadata.typ — 书籍元信息与视觉调色板（唯一事实源，封面 / styles / components 共用）

// ---- 书籍元信息 ----
#let title = "企业 AI 落地实战手册"
#let title-en = "Enterprise AI Implementation Handbook"
#let tagline = "从最小闭环到可复核、可接管的运行系统"
#let version = "v" + json("/package.json").version
#let year = "2026"
#let series = "OPEN HANDBOOKS · 01"
#let author = "Jace"
#let creator = "Betta Labs"
#let subject = "企业 AI / AI Native / Workflow / Agent"
#let keywords = "AI, Enterprise AI, AI Native, Agent, Workflow, Handbook"
#let lang = "zh-CN"

// ---- 调色板（浅色印刷风格）----
#let c-ink = rgb("#1a1a1a")        // 主文字
#let c-secondary = rgb("#555555")  // 次级文字
#let c-muted = rgb("#8a8a8a")      // 弱化文字
#let c-rule = rgb("#333333")       // 装饰线
#let c-border = rgb("#e0e0dc")     // 盒子描边
#let c-bg-soft = rgb("#f7f7f4")    // 引用/代码底色
