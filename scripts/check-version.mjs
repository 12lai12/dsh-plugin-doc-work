// 版本一致性哨兵（prepack）：治「payload 换了、版本号没换」——外部验收据此判特性基线。
// 单仓改线（2026-12-26 用户拍板，v0.1.17 起执行）后本包 payload 即唯一内容源，双仓 `docWork.*`
// 字段已删，断言随之收敛为一条硬判据：package.json version == payload CHANGELOG 首版。
// 三口径计数（git 树／npm 发布包／装机副本）不再对账写死的声明值，改为同屏打印供外部自检
// 比对——第七份外部评测 P3-1 的诉求仍在（按哪一档算都得一致），只是不再拿数字拦发布。
// 任一不符退 1，pnpm pack／npm publish 自动中断。
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = fileURLToPath(new URL('.', import.meta.url))
const ROOT = join(HERE, '..')
const PKG = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))
const PAYLOAD = join(ROOT, 'payload', 'doc-work')
const fails = []

function walk(dir) {
  const out = []
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, e.name)
    if (e.isDirectory()) out.push(...walk(full))
    else out.push(relative(PAYLOAD, full).split(/[\\/]/).join('/'))
  }
  return out
}

const files = walk(PAYLOAD)
const bytes = files.reduce((s, r) => s + statSync(join(PAYLOAD, r)).size, 0)

const cl = readFileSync(join(PAYLOAD, 'CHANGELOG.md'), 'utf8')
const m = cl.match(/^## (v\d+\.\d+\.\d+)\b/m)
const clVer = m ? m[1].slice(1) : null
if (!clVer) fails.push('payload CHANGELOG 里找不到已发布版本号（首版行格式变了？）')
if (clVer && PKG.version !== clVer) {
  fails.push('package.json version=' + PKG.version + ' 与 payload CHANGELOG 首版 v' + clVer + ' 不同号——stamp 显示的版本会被下游当成特性基线')
}

// 派生口径：npm 一律剥 .gitignore；材料化按 index.js SKIP_DIRS 再跳 .github 三件。
const gi = files.filter((r) => r.split('/').pop() === '.gitignore')
const giBytes = gi.reduce((s, r) => s + statSync(join(PAYLOAD, r)).size, 0)
const npmFiles = files.length - gi.length
const npmBytes = bytes - giBytes
const gh = files.filter((r) => r.split('/')[0] === '.github')
const ghBytes = gh.reduce((s, r) => s + statSync(join(PAYLOAD, r)).size, 0)
const matFiles = npmFiles - gh.length
const matBytes = npmBytes - ghBytes

console.log('SCANNED payload 文件=' + files.length + ' 字节=' + bytes + ' 发布包=' + npmFiles + '/' + npmBytes + 'B 装机=' + matFiles + '/' + matBytes + 'B' +
  ' changelog=' + (clVer || '未识别') + ' package=' + PKG.version)
for (const f of fails) console.log('FAIL ' + f)
console.log(fails.length ? '版本一致性 FAIL 合计 ' + fails.length : 'VERSION-CHECK PASS')
process.exit(fails.length ? 1 : 0)
