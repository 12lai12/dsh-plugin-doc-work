// dsh-plugin-doc-work — 把 doc-work 技能材料化到用户技能根（默认 ~/.dsh/skills/doc-work）。
//
// 设计要点（改动前必读）：
// 1. 落点刻意选在 skill provider 的默认发现根 user-dsh（asar 源码 dsh-skill-filesystem：
//    includeDefaultRoots → dshHome/skills），因此**不需要**动 customSkillDirs；尤其不能把它
//    指进 profiles\...\node_modules——watch 目录句柄钉死该目录及全部祖先，升级/重装自伤
//    （机制与工作区实测见 文档/写入闸所管/插件开发.md「插件挂载机制的硬事实」）。
// 2. 材料化=复制不是联接，带内容戳（payload 全树 sha256；v0.1.1 起 overlay 已并入仓库 scripts/）：
//    戳合 → 直接 return（重启 N 次零改写，也不扫描、不清孤儿——设计如此）；
//    仅 payload 变更那一次做覆盖式同步 + 清孤儿；
//    目录已存在但无本插件的戳 → 视为用户自己的东西，不覆盖不删除，心跳记 conflict，处置见 README。
// 3. 插件不跑 pip、不联网。依赖补齐是仓库内脚本 scripts/setup_pdf.ps1（docwk.py setup 转调它），
//    只由用户/agent 显式触发；给用户的顺序就两段：doctor 看通道 → 缺库再 setup_pdf（本机已有
//    现成库时预检命中、直接跳过下载）。插件不管回归，仓库侧自有名册——装插件的人是来干文档活的，
//    维护者流程不进插件任何路径（README/用户指引/注释都别写）。
// 4. 孤儿清理跳过 fixtures/ 与 _tmp/：样本随包分发、用户可能重生成，中间产物归任务，
//    都不是插件资产，绝不允许被下次升级抹掉。
// 5. 无自动首启自检：apply 里的自检必须 detached（不能拿 Word 试探的分钟级耗时阻塞宿主启动），而
//    **detached + 无控制台 + stdio 重定向**这一组合下 pwsh 实测三轮无声零输出/挂死（2026-12-14）；
//    有控制台的同步调用（spawnSync pwsh -File docwk.ps1 doctor）正常 rc=0 输出齐——限制在 detached 场景，
//    不是"spawn 一律不行"，别把偶发写成规律，也别再随手把自动自检加回 apply。
//    用户想验通道跑一句：pwsh -File ~/.dsh/skills/doc-work/scripts/docwk.ps1 doctor（README 同）。
// 6. 卸载清场（v0.1.14 拍板 → 第 11 份外部实测修正，v0.1.15）：cordis 确会把 apply 返回的函数
//    收集为 fiber 析构（@deepseek-ai/cordis lib：`typeof effect === "function" → runner.collect(effect)`），
//    但 DSH 0.3.0-rc.3 实测：市场「停用/卸载」两条路径（set_plugin enabled=false / remove_bundle）
//    都不触发它——三处残骸原封不动，fiber 行消失≠析构跑过。宣称撤回，改为用户可跑的一条指令：
//    `docwk.py sweep [--yes]`（材料化副本自带，卸载后仍在盘上，恰好跑得动）。本包的 apply 仍返回
//    析构保持前向兼容——宿主将来真接这条链即自动生效，两种宿主下行为都诚实：README 只写用户能动的那条。
//    护栏三条（与 sweep 同一原则）：①dest 必须带本插件内容戳才删（无戳/戳不认主＝用户的东西，不动）；
//    ②pip --user 装进解释器的库不删（共享资源），README 指路 pip uninstall；
//    ③不经宿主的路径（手删 node_modules、离线改 profile）本就没有任何回调窗口，手动删三处即可。
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { homedir } from 'node:os'

export const name = 'doc-work-plugin'
// 零 inject：不声明任何服务名——一个名字拿不到就整块静默 park（插件开发.md 硬事实），本插件不需要它们。
export const inject = []

const HERE = dirname(fileURLToPath(import.meta.url))
const PKG = JSON.parse(readFileSync(join(HERE, 'package.json'), 'utf8'))
const SRC = join(HERE, 'payload', 'doc-work')
const OVL = join(HERE, 'payload', 'overlay')
const STAMP = '.dsh-plugin-stamp.json'
const SKIP_DIRS = new Set(['__pycache__', '.git', '.github'])
const PRUNE_KEEP = new Set(['fixtures', '_tmp'])

function treeRoots() {
  return existsSync(OVL) ? [SRC, OVL] : [SRC]
}

function walkFiles(root) {
  const out = []
  const stack = [root]
  while (stack.length) {
    const d = stack.pop()
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const full = join(d, e.name)
      if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) stack.push(full) }
      else if (e.name !== STAMP) out.push(relative(root, full))
    }
  }
  out.sort()
  return out
}

function isKept(rel) {
  const top = rel.split('/')[0]
  return PRUNE_KEEP.has(top) || top === STAMP
}

function hashTree() {
  const h = createHash('sha256')
  for (const root of treeRoots()) {
    for (const rel of walkFiles(root)) {
      h.update(rel.split(sep).join('/'))
      h.update(readFileSync(join(root, rel)))
    }
  }
  return h.digest('hex')
}

function srcList() {
  const map = new Map()
  for (const root of treeRoots()) for (const rel of walkFiles(root)) map.set(rel.split(sep).join('/'), join(root, rel))
  return map
}

function copyFile(from, to) {
  mkdirSync(dirname(to), { recursive: true })
  writeFileSync(to, readFileSync(from))
}

function materialize(dest) {
  const srcHash = hashTree()
  const fresh = !existsSync(dest) || readdirSync(dest).length === 0
  if (!fresh) {
    const stampPath = join(dest, STAMP)
    if (existsSync(stampPath)) {
      let st = null
      try { st = JSON.parse(readFileSync(stampPath, 'utf8')) } catch { st = null }
      // 第 11 份外部评测附带发现（P3）：旧判据只比 srcHash 不校验归属——带他人戳的目录会在
      // apply 阶段被静默改写接管，卸载再整体删走，uninstallSweep 的「戳不认主，保留」反而不可达。
      // 归属不符一律按撞名处理（与无戳同一路径），交用户处置。
      if (st && st.plugin && st.plugin !== PKG.name) return { action: 'conflict', srcHash }
      if (st && st.srcHash === srcHash) return { action: 'already', srcHash }
    } else {
      return { action: 'conflict', srcHash }
    }
  }
  mkdirSync(dest, { recursive: true })
  const map = srcList()
  for (const [norm, from] of map) copyFile(from, join(dest, ...norm.split('/')))
  const srcSet = new Set(map.keys())
  let removed = 0
  for (const rel of walkFiles(dest)) {
    const norm = rel.split(sep).join('/')
    if (isKept(norm) || srcSet.has(norm)) continue
    rmSync(join(dest, rel), { force: true })
    removed++
  }
  writeFileSync(join(dest, STAMP), JSON.stringify({
    plugin: PKG.name, pluginVersion: PKG.version, srcHash, materializedAt: new Date().toISOString(),
  }, null, 2))
  return { action: fresh ? 'materialized' : 'updated', srcHash, removed }
}

function dshHome() {
  if (process.env.DSH_HOME) return process.env.DSH_HOME
  return join(homedir(), '.dsh')
}

// 卸载析构的实体：只认「本插件盖过章」的目录（设计要点 6）。DSH 0.3.0-rc.3 下宿主不会调用
// 本函数（第 11 份实测）——保留它服务前向兼容，当下的清场正路是 payload 里的 docwk.py sweep。
function uninstallSweep(dest, hbPath, logger) {
  const say = (m) => { if (logger && logger.info) logger.info('doc-work-plugin 卸载清理:', m) }
  const stampPath = join(dest, STAMP)
  if (existsSync(stampPath)) {
    let st = null
    try { st = JSON.parse(readFileSync(stampPath, 'utf8')) } catch { st = null }
    if (st && st.plugin === PKG.name) {
      try { rmSync(dest, { recursive: true, force: true }); say('已删材料化副本 ' + dest) }
      catch (e) { say('删除失败（可能被 Word 占用，关掉 Office 再删或重启后手删）: ' + dest + ' ' + (e && e.message)) }
    } else {
      say('戳不认主，保留目录不删: ' + dest)   // 有戳但 plugin 不是本包——不是我们的资产
    }
  } else if (existsSync(dest)) {
    say('目录无本插件戳（用户自己的东西），保留: ' + dest)
  }
  const hbDir = dirname(hbPath)
  try {
    if (existsSync(join(hbDir, 'heartbeat.json'))) { rmSync(hbDir, { recursive: true, force: true }); say('已删心跳目录 ' + hbDir) }
  } catch (e) { say('心跳目录删除失败: ' + hbDir + ' ' + (e && e.message)) }
  try {
    const cache = join(homedir(), '.cache', 'doc-work')   // 脚本侧 venv/中间产物的兜底落点（档案 §7 口径）
    if (existsSync(cache)) { rmSync(cache, { recursive: true, force: true }); say('已删缓存 ' + cache) }
  } catch (e) { say('缓存删除失败: ' + (e && e.message)) }
  // pip --user 装的库不清（解释器共享资源）——README「卸载」节给用户 pip uninstall 指路。
}

// 无自动首启自检（与设计要点 5 同口径）：曾计划的 detached doctor 自检路径已在 v0.1.1 前移除，
// 别再按旧注释把它加回 apply。payload 与仓库 git 树保持逐字节一致（无补丁），
// 解释器发现链全靠 docwk.ps1 自身（DSH 派生子进程 env 实测 62 键，USERPROFILE/DSH_HOME 俱在）。
export function apply(ctx, config = {}) {
  const home = dshHome()
  const dest = (config && config.skillDir) || join(home, 'skills', 'doc-work')
  const hbPath = (config && config.heartbeat) || join(home, 'dsh-plugin-doc-work', 'heartbeat.json')
  let result
  try {
    if (!existsSync(join(SRC, 'SKILL.md'))) throw new Error('payload/doc-work 缺 SKILL.md，包不完整')
    result = materialize(dest)

  } catch (e) {
    result = { action: 'error', error: String((e && e.stack) || e) }
  }
  try {
    mkdirSync(dirname(hbPath), { recursive: true })
    writeFileSync(hbPath, JSON.stringify({
      plugin: PKG.name, version: PKG.version, dest, hb: 'doc-work-plugin',
      loadedAt: new Date().toISOString(), ...result,
    }, null, 2))
  } catch { /* 心跳写不进不拦主流程（同 gate 边界 4） */ }
  if (result.action === 'error' && ctx && ctx.logger && ctx.logger.warn) {
    ctx.logger.warn('doc-work-plugin: 材料化失败:', result.error)
  }
  // 返回函数＝cordis fiber 析构（设计要点 6）：机制在 cordis 层属实，但 DSH 0.3.0-rc.3 的停用/
  // 卸载链实测不触发——当下卸载的清场正路是材料化副本自带 docwk.py sweep（README「卸载」节）。
  // 此注册保留：宿主接通该链的那天自动生效，无需改版。
  return () => uninstallSweep(dest, hbPath, ctx && ctx.logger)
}
