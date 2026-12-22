/**
 * 生成分组社交分享图（仅本地维护用）。
 *
 * 以 public/og-handbook.svg 的品牌版式为模板，按「手册正文 / 附录 / 专题 / 案例证据」
 * 输出 4 组差异化 1200×630 图片：主标题保持书名不变，用顶部标识、副标题与强调色区分分组。
 * macOS 下用系统 sips 把 SVG 渲染为 PNG；其它平台只生成 SVG 并提示需要自行转换。
 * CI（Ubuntu）不运行本脚本，PNG 作为静态资源随仓库提交。
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PUBLIC = path.join(ROOT, 'public')
import { VERSION } from './version.mjs'

const groups = [
  {
    file: 'og-handbook-chapters',
    tag: 'SANAGE / OPEN HANDBOOKS / 02 · CHAPTERS',
    accent: '#28594D',
    subtitle: '16 章正文：从自诊断到治理、评测与合规回退',
    label: '可复核  ·  可维护  ·  可接管'
  },
  {
    file: 'og-handbook-appendices',
    tag: 'SANAGE / OPEN HANDBOOKS / 03 · APPENDICES',
    accent: '#1E473D',
    subtitle: '附录 A–G：清单模板、指标口径与故障案例集',
    label: '可直接复用的方法资产'
  },
  {
    file: 'og-handbook-learn',
    tag: 'SANAGE / OPEN HANDBOOKS / 04 · TOPICS',
    accent: '#6D7169',
    subtitle: '按问题检索：落地、ROI、Agent 治理与稳定产出',
    label: '从问题出发的专题速查'
  },
  {
    file: 'og-handbook-cases',
    tag: 'SANAGE / OPEN HANDBOOKS / 05 · EVIDENCE',
    accent: '#A64F39',
    subtitle: '案例与证据：公开案例、试点证据包与事实卡',
    label: '证据可追溯  ·  结论不外推'
  }
]

const template = await readFile(path.join(PUBLIC, 'og-handbook.svg'), 'utf8')
const escapeXml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

for (const group of groups) {
  const svg = template
    .replace('SANAGE / OPEN HANDBOOKS / 01', escapeXml(group.tag))
    .replace('从最小闭环到稳定产出的企业运行系统', escapeXml(group.subtitle))
    .replace('可复核  ·  可维护  ·  可接管', escapeXml(group.label))
    .replace('width="66" height="14" fill="#A64F39"', `width="66" height="14" fill="${group.accent}"`)
    .replace(/>v[\d.]+</, `>v${VERSION}<`)
  const svgPath = path.join(PUBLIC, `${group.file}.svg`)
  await writeFile(svgPath, svg, 'utf8')
  if (process.platform === 'darwin') {
    execFileSync('sips', ['-s', 'format', 'png', svgPath, '--out', path.join(PUBLIC, `${group.file}.png`)], { stdio: 'ignore' })
  }
  console.log(`已生成 ${group.file}.svg${process.platform === 'darwin' ? ' / .png' : '（PNG 需自行转换）'}`)
}
