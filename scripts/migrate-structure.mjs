/**
 * 一次性目录重构记录脚本（M1）：旧路径 → 新路径映射 + 相对链接重写。
 *
 * 本文件记录 v3.1 仓库重构的完整映射表，供后续维护者追溯。
 * 链接重写带有「已按新位置可解析则跳过」判断，因此可重复运行做 dry-run 校验：
 *   node scripts/migrate-structure.mjs --check
 */
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const CHECK = process.argv.includes('--check')

/** 旧路径 → 新路径（相对仓库根，POSIX 分隔符） */
export const PATH_MAP = {
    // 书稿：前置
    '00-自序.md': 'book/frontmatter/preface.md',
    '01-开篇-企业AI战略与业务对齐.md': 'book/frontmatter/ai-strategy-and-alignment.md',
    // 书稿：正文
    '01-第1章-企业AI为什么难以稳定产出.md': 'book/chapters/ch01-why-ai-output-is-unstable.md',
    '02-第2章-自诊断：定位你的真实问题.md': 'book/chapters/ch02-diagnose-your-constraint.md',
    '03-第3章-认知校准：AI的真实能力边界.md': 'book/chapters/ch03-calibrate-ai-capabilities.md',
    '04-第4章-从单次生成到可复现工作流.md': 'book/chapters/ch04-from-generation-to-reproducible-workflows.md',
    '05-第5章-数据与知识：稳定产出的地基.md': 'book/chapters/ch05-data-knowledge-and-context.md',
    '06-第6章-场景落地：最小闭环设计.md': 'book/chapters/ch06-design-a-minimum-closed-loop.md',
    '07-第7章-员工工作方法：人机协作的日常实践.md': 'book/chapters/ch07-daily-human-ai-collaboration.md',
    '08-第8章-从1到N：多场景扩展与优先级管理.md': 'book/chapters/ch08-scale-use-cases-with-priority.md',
    '09-第9章-Agent与自动化：决策框架与治理要点.md': 'book/chapters/ch09-agent-and-automation-governance.md',
    '10-第10章-能力专题：RAG、微调与多模态的适用判断.md': 'book/chapters/ch10-rag-finetuning-and-multimodal.md',
    '11-第11章-价值评估与评测体系：如何算清AI的账.md': 'book/chapters/ch11-value-and-evaluation.md',
    '12-第12章-治理与组织协同.md': 'book/chapters/ch12-governance-and-organization.md',
    '13-第13章-人机协同与组织生产方式.md': 'book/chapters/ch13-human-ai-collaboration-and-work.md',
    '14-第14章-AI依赖与组织韧性.md': 'book/chapters/ch14-ai-dependency-and-resilience.md',
    '15-第15章-安全与合规.md': 'book/chapters/ch15-security-and-compliance.md',
    '16-第16章-完整案例集.md': 'book/chapters/ch16-public-cases-and-teaching-scenarios.md',
    '24-后记-从个人提效到企业级稳定产出.md': 'book/chapters/afterword.md',
    // 书稿：附录
    '17-附录A-可直接复用的清单与模板.md': 'book/appendices/app-a-templates.md',
    '18-附录B-常用指标与评测方法.md': 'book/appendices/app-b-metrics.md',
    '19-附录C-工具与平台参考.md': 'book/appendices/app-c-tools.md',
    '20-附录D-资料出处与延伸阅读.md': 'book/appendices/app-d-sources.md',
    '21-附录E-关于作者与进一步交流.md': 'book/appendices/app-e-author.md',
    '22-附录F-术语表.md': 'book/appendices/app-f-glossary.md',
    '23-附录G-AI-Failure-Casebook.md': 'book/appendices/app-g-failure-casebook.md',
    // 站点页面
    'index.md': 'site/index.md',
    '404.md': 'site/404.md',
    'start.md': 'site/start.md',
    'quickstart.md': 'site/quickstart.md',
    'lightweight-start.md': 'site/lightweight-start.md',
    'executive-summary.md': 'site/executive-summary.md',
    'about.md': 'site/about.md',
    'download.md': 'site/download.md',
    'templates.md': 'site/templates.md',
    'updates.md': 'site/updates.md',
    // 配套材料
    'evidence/README.md': 'materials/evidence/README.md',
    'evidence/UC-CS-001_客户咨询回复试点证据包.md': 'materials/evidence/UC-CS-001_客户咨询回复试点证据包.md',
    'evidence/UC-PROD-001_会议纪要试点证据包.md': 'materials/evidence/UC-PROD-001_会议纪要试点证据包.md',
    'evidence/UC-PROD-001_教学桌面演练记录.md': 'materials/evidence/UC-PROD-001_教学桌面演练记录.md',
    'facts/模型与工具动态事实卡登记册.md': 'materials/facts/模型与工具动态事实卡登记册.md',
}

const DIR_PREFIX_MAP = {
    'cases/': 'site/cases/',
    'learn/': 'site/learn/',
}
for (const key of Object.keys(PATH_MAP)) {
    if (key.startsWith('cases/')) {
        // 子目录文件（learn 与 cases 平铺）统一在下方按前缀映射
    }
}

function mapPath(oldPath) {
    if (PATH_MAP[oldPath]) return PATH_MAP[oldPath]
    for (const [prefix, replacement] of Object.entries(DIR_PREFIX_MAP)) {
        if (oldPath.startsWith(prefix)) return replacement + oldPath.slice(prefix.length)
    }
    return null
}

const reverseMap = new Map(Object.entries(PATH_MAP).map(([oldPath, newPath]) => [newPath, oldPath]))
const reversePrefixMap = Object.entries(DIR_PREFIX_MAP).map(([prefix, replacement]) => [replacement, prefix])
function oldPathOf(newPath) {
    if (reverseMap.has(newPath)) return reverseMap.get(newPath)
    for (const [replacement, prefix] of reversePrefixMap) {
        if (newPath.startsWith(replacement)) return prefix + newPath.slice(replacement.length)
    }
    return newPath
}
const SKIP_DIRS = new Set(['node_modules', '.git', '.handbook', '.workbuddy', 'dist', 'generated', '.vitepress'])
const exists = (rel) => existsSync(path.join(ROOT, rel))

async function walk(dir) {
    const entries = await readdir(dir, { withFileTypes: true })
    const files = []
    for (const entry of entries) {
        if (entry.isDirectory()) {
            if (SKIP_DIRS.has(entry.name)) continue
            files.push(...(await walk(path.join(dir, entry.name))))
        } else if (entry.name.endsWith('.md')) {
            files.push(path.relative(ROOT, path.join(dir, entry.name)).split(path.sep).join('/'))
        }
    }
    return files
}

const fileList = await walk(ROOT)
let changedFiles = 0
let changedLinks = 0
const unresolved = []

/** 计算旧位置下 linkPath 解析出的仓库相对路径 */
function oldTargetOf(linkPath, fromOld) {
    const base = path.posix.dirname(fromOld)
    if (linkPath.startsWith('/')) return linkPath.replace(/^\//, '')
    return path.posix.normalize(path.posix.join(base, linkPath))
}

function rewriteTarget(linkPath, fromOld, fromNew) {
    let decoded = linkPath
    try { decoded = decodeURIComponent(linkPath) } catch { /* 保留原值 */ }
    // 已按新位置可解析（说明已改写或本来无需改写）
    if (!decoded.startsWith('/')) {
        const tryNew = path.posix.normalize(path.posix.join(path.posix.dirname(fromNew), decoded))
        if (exists(tryNew)) return linkPath
    }
    const oldTarget = oldTargetOf(decoded, fromOld)
    const mapped = mapPath(oldTarget)
    if (mapped) {
        if (mapped === oldTarget && path.posix.dirname(fromNew) === path.posix.dirname(fromOld)) return linkPath
        return path.posix.relative(path.posix.dirname(fromNew), mapped)
    }
    // 未移动的静态文件（schemas、LICENSE 等）：若从新位置仍可解析则保留，否则给出新相对路径
    if (exists(oldTarget)) {
        const relative = path.posix.relative(path.posix.dirname(fromNew), oldTarget)
        return relative || linkPath
    }
    if (/\.md($|[#?])/.test(decoded)) unresolved.push(`${fromNew} -> ${linkPath}`)
    return linkPath
}

for (const currentPath of fileList) {
    const oldPath = oldPathOf(currentPath)
    const original = await readFile(path.join(ROOT, currentPath), 'utf8')
    const lines = original.split('\n')
    let inFence = false
    let fileChanged = false
    const result = []
    for (const line of lines) {
        if (/^\s*(```|~~~)/.test(line)) {
            inFence = !inFence
            result.push(line)
            continue
        }
        if (inFence) {
            result.push(line)
            continue
        }
        const parts = line.split(/(`[^`]*`)/g)
        let next = ''
        for (let i = 0; i < parts.length; i++) {
            const part = parts[i]
            if (i % 2 === 1) {
                next += part
                continue
            }
            let replaced = part
            const patterns = [
                /(\]\(\s*)([^)\s]+)([^)]*\))/g,
                /(^\[\^?[^\]]+\]:\s*)(\S+)/g,
            ]
            for (const pattern of patterns) {
                replaced = replaced.replace(pattern, (match, prefix, target, suffix = '') => {
                    if (/^(https?:|mailto:|tel:|javascript:|data:)/i.test(target)) return match
                    const hashIndex = target.indexOf('#')
                    const queryIndex = target.indexOf('?')
                    const cuts = [hashIndex, queryIndex].filter((index) => index >= 0)
                    const cut = cuts.length ? Math.min(...cuts) : -1
                    const pathPart = cut >= 0 ? target.slice(0, cut) : target
                    const tail = cut >= 0 ? target.slice(cut) : ''
                    if (!pathPart || pathPart.startsWith('/') || pathPart.startsWith('#')) return match
                    const newPathPart = rewriteTarget(pathPart, oldPath, currentPath)
                    if (newPathPart !== pathPart) {
                        changedLinks += 1
                        fileChanged = true
                    }
                    return `${prefix}${newPathPart}${tail}${suffix}`
                })
            }
            next += replaced
        }
        result.push(next)
    }
    const updated = result.join('\n')
    if (fileChanged && updated !== original) {
        changedFiles += 1
        if (!CHECK) await writeFile(path.join(ROOT, currentPath), updated, 'utf8')
    }
}

console.log(`扫描 ${fileList.length} 个 Markdown：改写 ${changedLinks} 处链接，涉及 ${changedFiles} 个文件。`)
if (unresolved.length) {
    console.log(`未解析的本地 .md 链接 ${unresolved.length} 处（前 30）：`)
    for (const item of unresolved.slice(0, 30)) console.log(`- ${item}`)
}
if (CHECK && changedFiles) process.exit(1)
