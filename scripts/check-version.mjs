// 版本一致性哨兵（prepack）：治「payload 换了、版本号没换」——外部验收据此判特性基线。
// 三条断言：① 包版本 == docWork.version（同号约定）② payload CHANGELOG 首版 == docWork.version
// ③ payload 实际文件数/字节数 == docWork.payload 里写的数字。任一不符退 1，pnpm pack/publish 自动中断。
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
if (PKG.version !== (PKG.docWork && PKG.docWork.version)) {
  fails.push('package.json version=' + PKG.version + ' 与 docWork.version=' + (PKG.docWork && PKG.docWork.version) + ' 不同号——stamp 显示的版本会被下游当成特性基线')
}
if (clVer && PKG.docWork && PKG.docWork.version !== clVer) {
  fails.push('docWork.version=' + PKG.docWork.version + ' 与 payload CHANGELOG 首版 v' + clVer + ' 不一致')
}

const declared = String((PKG.docWork && PKG.docWork.payload) || '')
const dm = declared.match(/(\d+)\s*文件\s*\/\s*([\d,]+)\s*B/)
if (!dm) fails.push('docWork.payload 未写「N 文件 / M B」口径，哨兵无从对账')
else {
  const n = Number(dm[1]), b = Number(dm[2].replace(/,/g, ''))
  if (n !== files.length) fails.push('docWork.payload 记 ' + n + ' 文件，实际 ' + files.length)
  if (b !== bytes) fails.push('docWork.payload 记 ' + b + ' B，实际 ' + bytes)
}

const dc = PKG.docWork && PKG.docWork.commit
if (dc && !/^[0-9a-f]{7,40}$/.test(String(dc))) fails.push('docWork.commit=「' + dc + '」不像 SHA')

console.log('SCANNED payload 文件=' + files.length + ' 字节=' + bytes + ' changelog=' + (clVer || '未识别') + ' package=' + PKG.version + ' docWork=' + ((PKG.docWork && PKG.docWork.version) || '未声明') + ' commit=' + ((PKG.docWork && PKG.docWork.commit) || '未声明'))
for (const f of fails) console.log('FAIL ' + f)
console.log(fails.length ? '版本一致性 FAIL 合计 ' + fails.length : 'VERSION-CHECK PASS')
process.exit(fails.length ? 1 : 0)
