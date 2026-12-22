/**
 * 读者验证包（T1–T5）完整性检查：任务卡、场景、观察表、判定表必须齐全且可互相追溯。
 */
import { access, readFile } from 'node:fs/promises'
import path from 'node:path'

const TASKS = [
  { id: 'T1', file: 'tasks/T1.md', scenario: 'SCENARIO-A', focus: false },
  { id: 'T2', file: 'tasks/T2.md', scenario: 'SCENARIO-B', focus: true },
  { id: 'T3', file: 'tasks/T3.md', scenario: 'SCENARIO-B', focus: false },
  { id: 'T4', file: 'tasks/T4.md', scenario: 'SCENARIO-A', focus: true },
  { id: 'T5', file: 'tasks/T5.md', scenario: 'SCENARIO-B', focus: true },
]

const REQUIRED_FILES = [
  'README.md',
  'observer-sheet.md',
  'scorecard.md',
  'scenarios/SCENARIO-A.md',
  'scenarios/SCENARIO-B.md',
  'results/TEMPLATE.md',
  ...TASKS.map((task) => task.file),
]

const TASK_SECTIONS = ['## 给读者的话', '## 必须产出', '## 通过判据', '## 观察点', '## 追问']

export async function checkValidation(root = process.cwd()) {
  const errors = []
  const base = path.join(root, 'validation')
  const read = async (relative) => readFile(path.join(base, relative), 'utf8')
  const exists = async (relative) => access(path.join(base, relative)).then(() => true).catch(() => false)

  for (const file of REQUIRED_FILES) {
    if (!(await exists(file))) errors.push(`validation/${file}：读者验证包缺少该文件`)
  }

  let readme = ''
  if (await exists('README.md')) {
    readme = await read('README.md')
    for (const token of ['T1', 'T2', 'T3', 'T4', 'T5', '通过规则', '边界与伦理']) {
      if (!readme.includes(token)) errors.push(`validation/README.md：缺少“${token}”相关内容`)
    }
    for (const task of TASKS) {
      if (!readme.includes(`tasks/${task.id}.md`)) errors.push(`validation/README.md：未列出 ${task.id} 任务卡`)
    }
    // 重点验收 T2、T4、T5 必须同时出现在 README 的通过规则表与任务卡
    const focusRow = readme.split('\n').filter((line) => /^\| T[1-5] \|/.test(line))
    const marked = focusRow.filter((line) => line.includes('**是**')).map((line) => line.slice(2, 4))
    if (marked.join(',') !== 'T2,T4,T5') {
      errors.push(`validation/README.md：通过规则表须且只须把 T2、T4、T5 标为重点，当前为 ${marked.join('、') || '无'}`)
    }
  }

  for (const task of TASKS) {
    if (!(await exists(task.file))) continue
    const source = await read(task.file)
    const title = source.split('\n')[0]
    if (!title.startsWith(`# ${task.id} `)) errors.push(`validation/${task.file}：标题须以“# ${task.id} ”开头`)
    if (!source.includes(`scenarios/${task.scenario}.md`)) errors.push(`validation/${task.file}：须指向场景 ${task.scenario}`)
    for (const section of TASK_SECTIONS) {
      if (!source.includes(section)) errors.push(`validation/${task.file}：缺少“${section}”小节`)
    }
    if (!source.includes('常见失败')) errors.push(`validation/${task.file}：缺少“常见失败”小节`)
    const isFocus = source.includes('重点验收')
    if (isFocus !== task.focus) errors.push(`validation/${task.file}：重点验收标注与 PRD 不一致（应以 T2、T4、T5 为重点）`)
    if (!(source.includes('部分通过') && source.includes('未通过'))) {
      errors.push(`validation/${task.file}：通过判据须同时给出通过、部分通过、未通过三种判定`)
    }
  }

  if (await exists('scorecard.md')) {
    const scorecard = await read('scorecard.md')
    for (const task of TASKS) {
      if (!new RegExp(`^\\| ${task.id}[ （(]`, 'm').test(scorecard)) errors.push(`validation/scorecard.md：汇总表缺少 ${task.id} 行`)
    }
    for (const keyword of ['复测规则', '问题分级', '六项观察指标']) {
      if (!scorecard.includes(keyword)) errors.push(`validation/scorecard.md：缺少“${keyword}”`)
    }
  }

  if (await exists('observer-sheet.md')) {
    const sheet = await read('observer-sheet.md')
    for (const keyword of ['六项观察指标', '能找到正确内容', '知道何时停止或升级', '主持者自检']) {
      if (!sheet.includes(keyword)) errors.push(`validation/observer-sheet.md：缺少“${keyword}”`)
    }
  }

  return { errors }
}
