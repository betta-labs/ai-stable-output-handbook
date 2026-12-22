// 版本号单一来源：以 package.json 的 version 为准，构建脚本统一从此读取。
import { readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

export const VERSION = pkg.version
