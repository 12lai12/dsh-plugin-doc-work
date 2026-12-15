# 发布交付说明（dsh-plugin-doc-work 0.1.0）

工具不缺、缺的是凭据：本机 `D:\pnpm\bin\pnpm.cmd`（12.3.4）可用并已 pack 出正式 tarball；
`~/.npmrc` 只有 cache/prefix/registry(=npmmirror) 三行，**无任何 _authToken**——publish 卡在 token，等用户给结果。

## 正式产物（以 pnpm pack 为准）

- `dsh-plugin-doc-work-0.1.0.tgz`：**146,166 B**，60 项，无 __pycache__；`.github` 在包内（payload 随 git 树）、材料化落点剔除——均为预期行为
- 早前 bsdtar 预打的 144,031B 版本已删除，避免双版本混淆
- 包内容 = files 白名单：index.js / package.json / cordis.patch.yml / README.md / payload（doc-work **v0.1.3** 的检出树去 `fixtures/`、`tools/`，52 文件 / 357,333 B + overlay 两脚本）
- 一致性判据（复核走这条链，别拿裸字节去比对象库）：逐个比 `git rev-parse v0.1.3:<path>` 与 `git hash-object <payload 文件>`，实测 **52/52 全等**。
  口径：payload 复制自工作树，与**检出结果**逐字节一致；`.gitattributes` 的 `* text=auto eol=lf` 使 git 对象库存 LF，而本机检出时 `scripts/regress_manifest.json` 仍为 CRLF（检出 6,244 B / 对象 5,963 B，差 281 个 CR，内容逐字符相同）。这是既有归一化规则，不是包被改过——用裸 `Get-FileHash` 直接比对象库会在这一个文件上出假红（本任务两轮各栽过一次）。
- engines.dsh = >=0.2.0-rc.1；无 @deepseek-ai/dsh* 精确 peer（装载器判据只看 engines.dsh/宽 peer，跨版本安全）

## 发布命令（拿到 token 后，本机即可执行）

```powershell
# 凭据：~/.npmrc 增一行 //registry.npmjs.org/:_authToken=<npmjs token>（发布目标 npmjs，不是 npmmirror）
Set-Location <本包目录>
& 'D:\pnpm\bin\pnpm.cmd' publish --registry https://registry.npmjs.org --no-git-checks
```

发布后 npmmirror 核验（国内市场经 npmmirror 拉包，新包同步滞后；症状＝市场报「版本被弃用或从未发布」）：

```powershell
Invoke-RestMethod https://registry.npmmirror.com/dsh-plugin-doc-work                                # 404/缺版 → 触发同步
Invoke-RestMethod -Method Put https://registry.npmmirror.com/-/package/dsh-plugin-doc-work/syncs
# 注意端点形态：/-/package/<pkg>/syncs，不是 /<pkg>/sync
# 重跑 GET，versions 出现 0.1.0 后到市场重试安装
```

## 市场收录

dshmarket 社区目录（awesome-dsh-plugin.com）按 npm 关键词自动收录，包已带 dsh / dsh-plugin / dsh-skill / doc-work / office 等 keywords；发布后目录未现则向 dsh-market 仓库提 issue 请求收录。Discover 长描述取 MARKET-COPY.md（pdf-render 属 B 段、退码 3/4 分列、大轮子网络未验保持原样）。

## 本机验收清单（已完成）

- 材料化五场景 + T2/T3 语义断言全过（v0.1.3 落点实测 52 files / 360,641B 含戳·lead 独立复核同数）
- 双壳 doctor rc=0（v0.1.3 payload）、setup_pdf 双壳 DryRun rc=0、隔离 PYTHONUSERBASE 小包安装端到端 ok、ALLREADY 预检路径实测跳过下载
- 真实任务：docx quick 探型（paras=10 FAIL=0）、PDF quick→docx 1.4s 出 76KB、pdf 零配置探测 rc=0（ENGINE=pypdf）
- 门禁：skill_lint 0/0、selftest 12 PASS、regress --full --strict 8/8 RC=0、check-all 154/0/0
- 未验：60MB 级大轮子完整下载（网络条件）；市场 UI 实装→重启→装载闭环（publish 后本机装一遍才算数）
## v0.1.1（2026-12-15）——payload 对齐上游 v0.1.4，npm 仍搁置

- payload＝上游 v0.1.4（7d18f5b）树去 `tools/`：**61 文件 / 680,583 B**，`git rev-parse v0.1.4:<path>` vs `git hash-object` 逐文件对账 **61/61 全等**；**fixtures 随包**（治外部验收缺陷 D 的安装副本 7 SKIP）；**overlay 取消**——setup_pdf.ps1 / setup_probe.py 收编进上游 scripts/（含 `--size` 并进 Join-Path 的死路修复、解释器链改捆绑优先）。
- npm 按用户拍板**不发**（npmjs/npmmirror 均 404 维持原状）。分发通道＝GitHub Release 资产：目录收录 PR（awesome-dsh-plugin #23113）条目的 `tarball:` 指向 release tgz，市场装的是 GitHub 包——**与本包 npm 悬置不冲突**。
- 收录门实况（12-15 截图）：唯一硬红＝**仓库年龄 0.1 天 < 1 天**（建仓 2026-12-14T15:22:41Z，约 12-15 15:22Z 自动清除），门自述「无需重新提交/推送/重开」；本次把条目 tarball 改指 v0.1.1 属内容修正，不算重交。Node 20 弃用警告是目录侧 runner 的事，与我们无关。
- 待办：release v0.1.1（资产 `dsh-plugin-doc-work-0.1.1.tgz`）上传后，PR 分支 `12lai12:add-doc-work-plugin` 的条目 yml 同步改 tarball URL；年龄清除后目录自动重做检查。

