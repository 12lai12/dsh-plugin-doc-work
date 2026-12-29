# dsh-plugin-doc-work 项目档案（发布线唯一账本）

> 2026-12-26 建档：本文件由 `PUBLISH-DELIVERY.md`（12-14 起逐版发布账）git mv 改名而来，同批吸收《doc-work-项目档案》§20–22。此后本插件的开发与发布账只写这一份，命名遵 `<插件名>-项目档案.md` 模板。
> 分工：发布流程与判据见 `plugin-release` 技能，本文不复述命令；机器事实（SSH/443、解释器、凭据存放）见《环境说明》；本机自用线现状见《doc-work-本机口径》（用户冻结令）；技能真源仓退役，冻结于 tag v0.1.16。

## v0.1.0（2026-12-14）——首次 pack 与 npm 卡点

工具不缺、缺的是凭据：本机 `D:\pnpm\bin\pnpm.cmd`（12.3.4）可用并已 pack 出正式 tarball；
`~/.npmrc` 只有 cache/prefix/registry(=npmmirror) 三行，**无任何 _authToken**——publish 卡在 token，等用户给结果。

### 正式产物（以 pnpm pack 为准）

- `dsh-plugin-doc-work-0.1.0.tgz`：**146,166 B**，60 项，无 __pycache__；`.github` 在包内（payload 随 git 树）、材料化落点剔除——均为预期行为
- 早前 bsdtar 预打的 144,031B 版本已删除，避免双版本混淆
- 包内容 = files 白名单：index.js / package.json / cordis.patch.yml / README.md / payload（doc-work **v0.1.3** 的检出树去 `fixtures/`、`tools/`，52 文件 / 357,333 B + overlay 两脚本）
- 一致性判据（复核走这条链，别拿裸字节去比对象库）：逐个比 `git rev-parse v0.1.3:<path>` 与 `git hash-object <payload 文件>`，实测 **52/52 全等**。
  口径：payload 复制自工作树，与**检出结果**逐字节一致；`.gitattributes` 的 `* text=auto eol=lf` 使 git 对象库存 LF，而本机检出时 `scripts/regress_manifest.json` 仍为 CRLF（检出 6,244 B / 对象 5,963 B，差 281 个 CR，内容逐字符相同）。这是既有归一化规则，不是包被改过——用裸 `Get-FileHash` 直接比对象库会在这一个文件上出假红（本任务两轮各栽过一次）。
- engines.dsh = >=0.2.0-rc.1；无 @deepseek-ai/dsh* 精确 peer（装载器判据只看 engines.dsh/宽 peer，跨版本安全）
### 发布通道备忘（通用配方已并入 plugin-release 技能，此处不再抄命令）

- npm 发布、npmmirror 同步端点与市场收录判据照技能执行。当时实况两条留档：目录按 npm 关键词自动收录；Discover 长描述取 MARKET-COPY.md。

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

## v0.1.6（2026-12-15）——同号首发包，待发（缺 npm 令牌）

- 上游：doc-work 新增两版 `f480ff0`（v0.1.5，外部评测报告问题 3/4/5）与 `886848f`（v0.1.6，`cmd_lint` 吞参数），tag 已推；GitHub `main`＝`886848f`，线上 tags 五枚（v0.1.2…v0.1.6）。
- payload：`git archive v0.1.6` 解包删 `tools/`＝**61 文件 / 687,587 B**，逐文件 `git rev-parse v0.1.6:<rel>` ↔ `git hash-object <文件>` 对账 **61/61 全等**；本封装仓 main＝`ce4c30b`。
- **同号约定生效**：包 `version`＝`docWork.version`＝payload CHANGELOG 首版＝0.1.6，`stamp.pluginVersion` 即特性基线（治外部报告问题 1 的双轨误读）。新增 `scripts/check-version.mjs` 于 prepack 断言（另对账 payload 文件数/字节数）；咬合测试已做（改回 0.1.1 即 FAIL 退 1）。
- 包：`dsh-plugin-doc-work-0.1.6.tgz`（**364,701 B**，65 项，零 `__pycache__`/`.pyc`，哨兵脚本不随包）。
- 门禁实测：发布侧 `lint` FAIL 0/WARN 0、`regress --full --strict` **11/11 绿**；**payload 树上同口径 11/11 绿且跑完零 .pyc**（安装副本自验的证据）；自用侧 `lint --skill … --scripts … --private` 0 红（1 WARN＝本地个案词，预期），名册按格合并成 12 格（保 `local-thesis-e2e` 与本机 `ocr-golden` 口径）；`check-all` 156/0/0。
- **发布实况（12-15 15:30Z+8）**：`pnpm publish` 回 `✅ Published`（rc=0）——**元数据已放开**（`…/0.1.6` 版本行带 shasum、`dist-tags.latest=0.1.6`），**tarball 发布当刻 404（HEAD 与 GET 同）＝元数据与制品分两步放开，约 10 分钟后已通**：线上包实测 364,701B、sha1 `5366868f…` 与 registry 记的 shasum 全等，解包核对 version=0.1.6／docWork=0.1.6／commit=886848f、65 项、payload 61 文件／687,587B、零 .pyc、SKILL.md 与 6 份 fixtures 俱在；npmmirror 的 tarball 已可下载而文档 `dist-tags` 仍显 0.1.1（两次 PUT syncs 任务 success、缓存滞后）。令牌教训：第一枚**漏勾「绕过 2FA」**，`whoami` 正常但 publish 退 403（`…bypass 2fa enabled is required`）；第二枚三件套齐即通过。临时 `.npmrc` 用完即删，实测盘上零残留。**复查判据一条**：`Invoke-WebRequest 'https://registry.npmjs.org/dsh-plugin-doc-work/-/dsh-plugin-doc-work-0.1.6.tgz' -Method Head` 回 200 即全通，再回链评测人。命令（复用时照抄）：`& 'D:\pnpm\bin\pnpm.cmd' publish .\dsh-plugin-doc-work-0.1.6.tgz --registry=https://registry.npmjs.org --no-git-checks --ignore-scripts`。
- **发布是上架的前置**：目录条目已删 `tarball:` 覆盖改走 npm 默认（目录仓提交 `2f13b77f`），PR [awesome-dsh-plugin/awesome-dsh-plugin#23113](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/23113) 实测 **state=open / merged=false**（12-15 复查），年龄门约 15:22Z 转绿；不发 npm 则合并后市场装到的仍是 0.1.1（payload v0.1.4）。
- 本机市场缓存旁证：`profiles\desktop\.dsh-market\discovery-compatibility-v1.json` 里 `dsh-office-tools` 命中 1、`doc-work` 命中 0 ＝ 尚未收录。

## v0.1.7（2026-12-15）——第四轮外部评测四条 P1 落地

- 上游：doc-work `e1b3c11`（四条 P1＋三条 P2/P3＋六格反形态样本）与 `7b94c3b`／`e8d9f72`（COM 探测前先收僵尸、壳窗口判据）三提交，tag `v0.1.7` 指 `e8d9f72`。
- payload：`git archive v0.1.7` 解包删 `tools/`＝**67 文件 / 902,594 B**，逐文件 `git rev-parse v0.1.7:<rel>` ↔ `git hash-object` 对账 **67/67 全等**；6 个 ps1 全带 BOM；零 `__pycache__`/`.pyc`。
- 同号约定续用：包 `version`＝`docWork.version`＝payload CHANGELOG 首版＝**0.1.7**；`scripts/check-version.mjs` 在 prepack 断言（含 payload 文件数/字节数对账）。本次实测 `pnpm pack` 走 prepack 通过——前提是把捆绑 node 目录放进 PATH，否则 prepack 假失败（本机 `node` 不在 PATH）。
- 包：`dsh-plugin-doc-work-0.1.7.tgz`（**539,946 B**，71 项；解包自证 payload 67 文件／902,594B 全等、零 .pyc、无 `.npmrc` 混入；sha1 前 12＝`60e9a565ff9e`、sha256 前 12＝`0566ec14a4d9`）。
- 门禁实测（技能仓工作树，与 tag 同源）：`regress --full --strict` 满档 **18 格**，一轮内 17 绿（含 `thesis-e2e` 16s、`entry-interpreter` 197s）；`pycache-hygiene` 因测试方自己用裸 `python -c` 导入过 `docwk`、落下 `docwk.cpython-312.pyc` 而判红——清场后单格复绿，属测试方污染而非技能产物（与第三轮评测人撞到的同一格同类）。`lint` FAIL 0／WARN 0、`pyc=0`；`make_fixtures.py --check` 形态断言 35／0。
- **咬合测试（撤守卫即红；在副本上做，不污染工作树）**：撤正则修复→`chapter-outline` RED；撤样式 WARN→`heading-style` RED；退回旧转发→`normalize-fix` RED；撤 usage 守卫→`usage-contract` RED；TOKEN 退回 ASCII-only→`fill-cjk-token` RED；撤解释器重解→`entry-interpreter` RED（报的正是新写的缺库人话）；只把诊断塞回 stdout 而消费端已修→`pptx-com-rows` 仍 GREEN（证明解析层挡住了老 bug），再把解析退回整段 `json.loads`→RED；还原后全部回绿。
- 新增 `publishConfig`（registry=npmjs／access=public）：本机 pnpm 默认 registry 是 **npmmirror**，不带它 `pnpm whoami` 直接 `ERR_PNPM_WHOAMI_UNAUTHORIZED`——上一轮靠命令行手递 flag，本轮固化进包配置。
- 自用副本（`_dsh\skills\doc-work` ＋ `_dsh\scripts\doc-work` 两处布局）已同步本轮代码：脚本层覆盖，名册单独合并＝发布 18 格＋本机专属 `local-thesis-e2e` 共 **19 格**；新样本入 `skills\doc-work\fixtures`；`lint --private` FAIL 0／WARN 0。
- **发布实况（12-15 17:40:47 本地受理，publishTime 09:43:24Z）**：`pnpm publish --access public` 回 `✅ Published`（rc=0），同一次调用里 prepack 哨兵跑通并打 `VERSION-CHECK PASS`（前提：捆绑 node 目录进 PATH，否则 `node` 找不到→prepack 假失败）。
  发布当刻（17:41）线上仍读不到：`latest=0.1.6`、0.1.7 版本行不存在、tarball HEAD 404。17:45 复查 **`latest=0.1.7`**，版本行 `shasum=60e9a565ff9e2fca37a590db22e435afaa2f3bb9`——与本地 tarball 的 sha1 **全等**，制品同一性不必等下载放开即可判。17:49 tarball **HEAD=200**（发布后约 9 分钟；上一轮是约 10 分钟，量级一致）。
- **线上包端到端自证**（从 npm 下载后解包）：539,946B、71 项、payload **67 文件／902,594B**、零 `.pyc`/`__pycache__`、`version=0.1.7`、`docWork=0.1.7/e8d9f72`、`publishConfig.registry=npmjs`、SKILL.md 139 行、fixtures 12 份、名册 **18 格**、6 个 ps1 全带 BOM、`tools/` 已剔。**npmmirror 也已到位**：触发 `PUT /-/package/dsh-plugin-doc-work/syncs`（任务 `6b210d4cd6f2773e278e3436`）后复查 `latest=0.1.7` 且镜像 tarball HEAD=200——本轮镜像文档没像上一轮那样滞后。
- **GitHub 推送（17:5x 完成）**：17:39-17:41 曾四轮全挂（`github.com:443` 与镜像 `ghfast.top:443` 同时连不上，**非配置问题**——`insteadOf` 按 runbook 推前撤、推后还原并验证在位）；十几分钟自愈后按同一序列推成：技能仓 main `e1b3c11..e8d9f72` ✓、tag `v0.1.7` 新建 ✓（`git ls-remote --tags` 现见 v0.1.2…v0.1.7 共七枚）、封装仓 main `c7744b4..da8d953` ✓。**仍未做**：GitHub Release 资产停在 v0.1.2（388,301B），对外发压缩包需按 v0.1.7 重打。
- **令牌收尾**：本轮 publish 用的临时 `.npmrc`（包目录内）在 publish 成功后即删，并确认没被 `pnpm pack` 打进包（解包查 `*npmrc*` 命中 0）；新增 `.gitignore` 含 `.npmrc`，防将来误提交。**仍建议把账号上这枚粒度令牌撤掉**，下次发版再建（runbook 已成型，重建成本约一分钟）。
- 备注（写作事故，留痕防误读）：本节「发布实况」第一次是用无校验的字符串替换写的，锚点当时不存在→**静默没落上**；复查文件尾部发现后改为追加重写。教训与本轮 P1-3 同族：改文件后要用读回或 grep 断言，别信「调用没报错就是写进去了」。
- **0.1.8 待办（本轮查出的观测性缺陷）**：Word COM 起进程在本机实测挂 2166 秒才返回；`_has_word_com` 只等 90s 即判缺能力，名册因此把 `thesis-e2e` 报成「缺能力 word」的假 SKIP。修法＝把**探测超时**与**探测失败**在文案/退码上分开（超时要说「Word 在但起进程卡住，先清壳窗口再试」），别都写成缺能力。

## v0.1.8（2026-12-15）——第五轮复测五条收口，改动全在重解那一条路径上

- 上游：doc-work `4e62f56`（单提交收 N1/N2/N3/N4/N5 ＋ 章号夹空格 ＋ 裸 venv 两处），tag `v0.1.8` 指该提交；`git ls-remote origin refs/heads/main refs/tags/v0.1.8` 直验两条均＝`4e62f56b0b10…`（推前撤全局 `insteadOf`、推后还原并回读确认在位）。
- payload：`git archive v0.1.8` 解包删 `tools/`＝**67 文件 / 910,777 B**，逐文件 `git rev-parse v0.1.8:<rel>` 与 `git hash-object` 对账 **67/67 全等**；零 `.pyc`／`__pycache__`；6 个 ps1 全带 BOM。
- 同号：包 `version`＝`docWork.version`＝payload CHANGELOG 首版＝**0.1.8**；`docWork.commit`＝`4e62f56`；`docWork.payload`＝67／910,777。`check-version.mjs` 打 `VERSION-CHECK PASS`。打包前提：捆绑 node 目录得进 PATH——`prepack` 调的是裸 `node`，本机 PATH 无 node 时报 not recognized（本轮实测撞到）。
- 包：`dsh-plugin-doc-work-0.1.8.tgz`＝**541,082 B**、70 项；sha1 前 12＝`061b19d4f1fd`、sha256 前 12＝`049da7430d77`；解包自证零 `.pyc`、无 `.npmrc`／`tools/` 混入。
- **本轮新查出的打包事实（记死，别当技能问题）**：包内 payload＝**66 文件／910,643 B**，比仓库 payload 少一件、少 134 B，少的正是 `payload/doc-work/.gitignore`。历史包对比：0.1.1／0.1.6／0.1.7 各含 1 条 `.gitignore`，0.1.8 含 0 条；把它显式写进 `package.json` 的 `files` 也无效——npm 系打包器按文件名排除 `.gitignore`。装机目录不是 git 工作树，该件零功能影响，故接受现状：`docWork.payload` 记仓库口径（哨兵验的是它），包内体积以 registry 的 `unpackedSize` 为准。要包内也齐 67 只能改名随包或换打包路径，不值一次发版。
- GitHub：两仓均已推并 `ls-remote` 直验——技能仓 `refs/heads/main` 与 `refs/tags/v0.1.8` 同为 `4e62f56b0b10…`；封装仓 `refs/heads/main`＝`cb062b247452…`（本仓推送撞了四轮 `github.com:443` 连接失败，第 5 次前后网络自愈；全局 `insteadOf` 每次推前撤、推后还原并回读在位）。封装仓工作树干净（`git status --porcelain` 空）。
- 门禁实测（改前改后各一轮满档，SKILL §4 要求）：改前（v0.1.7 隔离副本、齐库起跑）**18/18 绿**；改后（工作树）**18/18 绿**；`selftest` FAIL 0；`lint` FAIL 0／WARN 0；`make_fixtures --check` 形态断言 35 项 FAIL 0。
- **N3 专门验收**：从裸 venv 起跑 `regress --full --cell entry-interpreter`（五步版）＝**GREEN 202s**。v0.1.7 上同一命令是红的（标记被继承→不重解→断言 `[PY]` 落空），这正是报告的一次性修法收不住的那一处。
- 裸 venv 落点改系统临时目录＋按技能目录取键＋复用前验活后，本格满档耗时 196s→**19s**。
- 鉴权：临时 userconfig 写在 `%TEMP%\dsh-npm-auth-018.ini`（工作区外、包外），用 `NPM_CONFIG_USERCONFIG` 指过去，`whoami`＝`12lai12` 后 publish，发完即删并确认不存在。~~本轮令牌曾明文进过会话，用完请在 npm 侧撤销~~ （12-27 凭据口径变更作废）。
- **发布实况（12-15 19:2x 本地）**：`pnpm publish <tgz>` 回 `✅ Published`（rc=0）。发布后 45 秒复查：`latest` 仍 0.1.7、`…/0.1.8` 版本行 404、tarball HEAD 404——与 0.1.6／0.1.7 同型的元数据与制品分两步放开滞后。已挂后台每 60 秒轮询（≤12 次）；判「装得上」只认 tarball HEAD 200，放开后回填本行。

## v0.1.9（2026-12-15）——收 v0.1.8 自带的落点副作用

- 为什么有这一版：v0.1.8 把裸 venv 落点从 `SKILL_DIR/_tmp` 改成 `tempfile.gettempdir()`，而 CPython 在 `TEMP`／`TMP`／`TMPDIR` 全被剥掉时**兜底返回当前目录**——本机的宿主子进程正是这个形态（已立案的 env 剥离缺陷），当天工作区根就长出一个 `doc-work-regress`，且 venv 内 `python.exe` 句柄未放，`Remove-Item`／`rmdir` 全 Access denied。属我自己在收 bug 时新开的可控面，按档案 §5「红了报绿／静默即改」当场收，不攒到下轮。
- 修法：新增 `_scratch_root()` 显式解析——`DOC_WORK_TMP` → 环境里的 `TEMP`／`TMP`／`TMPDIR`（须绝对且存在）→ `%USERPROFILE%\.cache\doc-work` → 全落空才回退技能目录内 `_tmp`；**任何分支都不取 CWD**。无 TEMP 环境实测落点 `C:\Users\18038\.cache\doc-work`，有 TEMP 落 `%LOCALAPPDATA%\Temp`。
- 上游：`c8aef38`（单提交），tag `v0.1.9`；两指针均已 `ls-remote` 直验为 `c8aef382f13b…`。
- payload：`git archive v0.1.9` 删 `tools/`＝**67 文件／913,150 B**，67/67 `hash-object` 全等、零 `.pyc`。包 `dsh-plugin-doc-work-0.1.9.tgz`＝**542,325 B**、70 项、sha1 前 12＝`c8c3bbcbd986`。同号四处已升（`version`／`docWork.version`／`commit`／`payload`），`check-version.mjs` 打 `VERSION-CHECK PASS`。
- **本轮被哨兵救下一次（记死流程）**：我先在 `payload\doc-work\` 树里跑了 `regress --quick`，名册把 `_tmp/` 落在该树内 → 哨兵立刻 `FAIL 合计 2`（80 文件／1,692,982B），拦下一次会带着测试垃圾出厂的发布。**流程改为：随包自验要在临时目录里解包验，验完再 pack 前要重跑哨兵**。
- 门禁：`lint` 0/0、`regress --quick` 13/13、`selftest` FAIL 0、`entry-interpreter` 格 GREEN 76s。中途一次红：我自己 `python -c "import docwk"` 落了一个 .pyc → `pycache-hygiene` 判红，清场复绿（这格真会咬，包括咬我自己）。
- 自用副本已同步 54 件（名册不覆盖，保 `local-thesis-e2e`＝19 格）；自用侧 `lint --private` 0/0、`regress --quick` 13/13。
- 发布：`pnpm publish <tgz>` rc=0；线上已端到端验讫（发布后约 6 分钟）：`dist-tags.latest=0.1.9`、版本行 `shasum=c8c3bbcbd986d9de…`＝本地 tarball sha1 **全等**、**tarball HEAD 200**、`unpackedSize=929,658`。
## v0.1.10（2026-12-15）——通道层十条 + 判据层 R1/R2，两份外部报告一并收口
 
- 触发：第 7 份复测（v0.1.9，残留 R1/R2）与第 6 份装机实测（v0.1.7 通道层 3×P1＋3×P2＋P3）——本档案 §4 台账 6/7 两行。
- 上游：提交 `98613f4`、tag `v0.1.10`。**推送已完成（12-15 深夜补记）**：GCM 凭据失效＋github.com:443 域断＋ghfast 只转 GET——最终走 `ssh://git@ssh.github.com:443/12lai12/doc-work.git`（公钥经 CUA 操控浏览器加进账户，密钥 `~/.ssh/id_ed25519`），main＋tag 直验通过；封装仓同通道推成（5f21bb5..ec94b8f）。两仓 origin push URL 均已改 ssh，下次发版不再依赖 ghfast 或浏览器凭据。
- payload：`git archive v0.1.10` 删 `tools/`＝67 文件／935,841 B，67/67 `hash-object` 全等、零 `.pyc`；解包 tgz 再验与树全等 66/67——差的 `.gitignore` 系 npm pack 固有行为（v0.1.9 包同样 66 件），非回归。
- 门禁：`lint` 0/0（scripts=indexed=25，P3 口径已齐）、`selftest` FAIL 0、`regress --full --strict` 20/20 绿（两轮：一轮 pptx 步2 假红后收窄判据再全绿）、`regress --quick` 15/15。
- 包：`dsh-plugin-doc-work-0.1.10.tgz`（552,648B）；哨兵 prepack 全对（package=docWork=changelog=0.1.10、commit=98613f4、payload 67/935841）。
- **哨兵第二次救下同型错误（记死）**：我又在 payload 树里跑了 `regress --quick`，`_tmp\regress\` 落进发布树 → pack 报 80 文件/1.7MB。清场重打即过。发布验证一律把 TREE 行指回上游仓，别拿 payload 树当工作台。
- 发布凭据：临时 userconfig 写 `%TEMP%\dsh-npm-auth-0110.ini`（包外、工作区外），`NPM_CONFIG_USERCONFIG` 指过去；发布后删除。
- 发布：`pnpm publish dsh-plugin-doc-work-0.1.10.tgz` ✅ Published（rc=0）。**线上端到端验讫**（发布后约 12 分钟）：`dist-tags.latest=0.1.10`、版本行 `shasum=a575f0e94e12f76f7e6293a39a9d7cb17b9bc699` 与本地 tarball SHA1 全等、`unpackedSize=952,827`、tarball HEAD 200。
- 自用同步（真源反转后首轮）：v0.1.10 已同步 `_dsh\scripts\doc-work\`（28 件覆盖）＋ `_dsh\skills\doc-work\`（文档 28 件＋SKILL 合并本机口径句＋environment 保「本机口径」节）；名册按格合并＝上游 20＋本机 `local-thesis-e2e`＝**21 格**；自用侧 `lint --private` 0/0、`regress --quick --private` 15/15、`doctor` 自证 `TREE=plain`。备份 `\_dsh\备份\doc-work-自用同步前-20261215-232124\`。
## v0.1.11（2026-12-16）——包壳版：修市场 npm 映射断链

- 触发：市场收录后实装失败——卡片报「connection to github.com timed out after 5000ms」。查宿主 `dsh-plugin-manager/lib/index.js`（asar 解包）：预检只拦 git 源，npm 包名不查；而市场索引条目 `npm: null`、install 命令是 `dsh plugin add github:12lai12/dsh-plugin-doc-work`。根因＝发布包 `repository.url` 指向上游开发仓 `doc-work`，目录侧规则要求指回**收录仓**才自动关联 npm 映射（contributing.md「npm 包」节；手写 `npm:` 字段被校验拒）。
- 改动（仅元数据，payload 技能内容逐字节同 0.1.10）：`package.json` repository → `git+https://github.com/12lai12/dsh-plugin-doc-work.git`；`docWork.version`＝0.1.11；payload CHANGELOG 加 v0.1.11 包壳节；`docWork.payload` 计数更新 67 文件／936,471B（基于 98613f4＋包壳节）。
- 包：`dsh-plugin-doc-work-0.1.11.tgz`（554,533B，shasum `162e3735dfd25245560b7dd16588c087652ff2e1`）；prepack 哨兵 `VERSION-CHECK PASS`；解包核验 version/repository/docWork 三项全对。
- git：封装仓提交＋tag `v0.1.11`＝`938635b`，经 `ssh://git@ssh.github.com:443` 推成，api.github.com 直验远端 refs 全中。附带发现：**ghfast.top 镜像已不可达**（fetch 通道 ls-remote 挂 300s 超时 rc=1），封装仓 fetch 自该日起断，push 不受影响。
- 过渡解（已执行）：`dsh plugin --profile desktop add dsh-plugin-doc-work@0.1.10` 直装成功（1.5s 走 registry，零预检）——npm spec 不触发 GitHub 预检，市场装不上时 CLI 按包名直装即可。
- 发布凭据：临时 userconfig `%TEMP%\dsh-npm-auth-0111.ini`（包外、工作区外），`NPM_CONFIG_USERCONFIG` 指过去，发布后删除并核验不存在。首跑 `ERR_PNPM_GIT_UNCLEAN`（tarball 未跟踪脏工作树），补 `--no-git-checks` 重发（与 0.1.6 配方一致，见上文 L20）。
- 发布：`pnpm publish dsh-plugin-doc-work-0.1.11.tgz --access public --no-git-checks` ✅ Published（rc=0，12-16 午间）。
- **线上端到端验讫**（发布后约 1.5 分钟，round=1）：`dist-tags.latest=0.1.11`、版本行 `shasum=162e3735dfd25245560b7dd16588c087652ff2e1`＝本地 tarball sha1 **全等**、`repository=git+https://github.com/12lai12/dsh-plugin-doc-work.git`、**tarball HEAD 200**；npmmirror `latest=0.1.11`（PUT sync 受理后即跟上）。
- 市场映射重建：目录仓 build-site.yml 每日 02:23 UTC 定时 probe；下一次日探后条目 install 命令应切成 `dsh plugin add dsh-plugin-doc-work`。复查法：本机市场缓存 `catalog-served\v1\*.json` 该条目 `npm` 字段非 null。

## v0.1.12（2026-12-16）——发布卫生版：抹除作者环境痕迹

- 触发：自查发布物发现 `fixtures/sample-formulas.xlsx` 元数据 `lastModifiedBy` 带生成机 Office 账号真实姓名（0.1.1~0.1.11 全部中招）；另有「本机实测」等作者机器叙事措辞 9 处。
- 处置：源仓 `doc-work` 卫生版 v0.1.11（commit 3fdebca 已推）；本包 0.1.12 重打 payload 同号。xlsx 逐条比对仅 core.xml 差异，公式/缓存值原样；lint 双仓 0/0、哨兵 PASS。
- npm：`pnpm publish` 0.1.12；旧版 0.1.1~0.1.11 全部 deprecate（「样本元数据含个人姓名，请升级 0.1.12」）。npm 上旧 tarball 无法事后抹除，deprecate 是现行手段。
- 仓库卫生：历史打包件（0.1.1/0.1.6~0.1.10.tgz）曾被 git 追踪——`git rm --cached` 出库并 ignore `*.tgz`。**注意：这些 blob 在 GitHub 历史提交里仍可翻出姓名，彻底清除需重写历史（force push），待作者决定。**
- 鉴权：临时 userconfig `%TEMP%\dsh-npm-auth-0112.ini`，发布与 deprecate 完成后已删除。

## 历史重写（2026-12-16）

- 动因：旧版 tgz（0.1.1~0.1.10）曾被两仓 git 追踪，内层样本 xlsx 元数据带姓名；仅出库不清历史。
- 手段：镜像 clone → `git filter-branch --index-filter`（xlsx blob 统一替换为干净版 870a9560；
  封装仓另剔全部 tgz 路径）→ 强推 GitHub（双仓 main＋全部 tags 换链）。git-filter-repo 在
  本机沙箱下静默空转，弃用；filter-branch 原生可用。
- 新锚点：doc-work main=d2b6d37；dsh-plugin-doc-work main=a6775d8。本地两仓已同步新历史并
  gc prune，全历史复扫仅剩干净 blob。原历史镜像留档 `_dsh\备份\*-原历史镜像-*.git`（含姓名，
  属本机私有，不外发）。
- 残留窗口：GitHub 对旧对象有 GC 延迟——源仓旧 main 已 404，封装仓旧 main（f74c728）暂仍可
  直接访问；数日内会自然失效，急清可走 support@github.com 请求对象移除。
- 注意：外部若有按旧 SHA 的引用（本档上一节的 a575f0e94e12 等 shasum 行）历史链已断，属预期。

## v0.1.13（2026-12-16）——payload 升到 doc-work v0.1.12（WPS 适配）

- payload＝上游 v0.1.12（d579bd6）去 `tools/`：**69 文件 / 1,017,279 B**（含新增 `scripts/office_suite.ps1`
  与 `scripts/wps_convert_com.ps1`）；`check-version.mjs` 三方同号 PASS（package＝docWork.version＝
  payload CHANGELOG 首版＝0.1.13）。
- 门禁（都用**发布副本**复跑过，不只工作树）：`skill_lint` 0 FAIL/0 WARN；`regress --full --strict`
  26/26 绿、0 跳过；发布副本内单独跑 `wps-native-roundtrip` 亦 GREEN，跑完 payload 仍 69 文件未脏。
- tarball：`dsh-plugin-doc-work-0.1.13.tgz` 586,613 B，sha1 `082e7ee60aa66aa4d94f8e33d2d71253e6057bc2`；
  包内 72 项、payload 68 项（npm 一贯剥 `.gitignore`，非本轮回归）、无 `__pycache__`/`tools/` 残留。
- **发布卡在 npm 待审（重要）**：`pnpm publish` 首跑回 `✅ Published`，但线上 404；重发得
  `E409 Cannot publish over previously staged version "0.1.13"`。实测 tarball `HEAD 200`（文件已上到
  registry 存储），而 packument 无 0.1.13、`time` 无该键——即版本处于 **staged（待审）**，未正式发布。
  结论：**别信 pnpm 那句 ✅，判发布成不成只看 packument 与 tarball 端点**。旧版 0.1.11/0.1.12 发布后
  约 1.5 分钟即可见，本轮未见——需到 npm 网页端/账户邮件看是否有确认或安全审查要求；放行前
  npmmirror 与市场映射都无从同步（mirror 现 latest 取空、无 0.1.13）。
- 市场映射另一处待观察：本机市场缓存里 `dsh-plugin-doc-work` 条目仍 `npm: null`、install 走
  `github:12lai12/dsh-plugin-doc-work`。原因不是包写错——npm 侧 `repository` 已指回收录仓，
  而是日探跑在 03:45 UTC，而 0.1.11/0.1.12 发布在 04:35/07:35 UTC（探针在发布之前）。
  复核法同旧例：下一次 02:23 UTC 日探后看缓存条目 `npm` 字段是否非 null。
- 凭据：临时 userconfig `%TEMP%\dsh-npm-auth-0113.ini`，用完即删并核验不存在（本文件发布后共清两次）。

## v0.1.14（2026-12-16）——payload 升到 doc-work v0.1.13（第八份外部实测修复）

- 触发：第八份外部评测 `dsh-plugin-doc-work-0.1.13-实测使用报告.docx`（真机逐条跑命令，P1×3/P2×3/P3×7）。
  结论「WPS 适配可合，三条 P1 随 0.1.14 发」；本报告每条指控都先经本机 grep/实测复核再落码，
  其中 P3「PAGE 域扫描面」一条经复算**改判**：扫描面本就覆盖 header/footer 部件，真正漏的是
  `fldSimple` 简写形态——修的是正则形态，不是扫描范围（纪律二：外部修法必须本机复核再落）。
  本机复算另抓出报告没走到的第四处：`toc-from-pdf` 即便补上 import os，旧解析只认 `/Dest`，
  而 Word/pymupdf 书签写 `/A(GoTo)`——页码会整表 null，换个姿势假绿。一并修并加名册格钉死。
- payload＝上游 v0.1.13（cb2885f）去 `tools/`：**71 文件**（含包壳节；去包壳节与
  `git archive v0.1.13` 逐文件 hash 71/71 全等）。名册 26→**30 格**、样本 +2（`bookmarked.pdf`、
  `fill-badshape.json`）。
- **三口径发布卫生（收 P3-1 建议）**：`check-version.mjs` 新增派生断言——git 树 71/1,043,172B、
  npm 发布包 70/1,043,038B（npm 剥 `.gitignore` 134B）、装机副本 67/1,041,119B（再跳 `.github`
  三件/1,919B）同屏打印，`docWork.payloadNpm`/`docWork.payloadMaterialized` 声明与实况不符 pack 即中断。
  该哨兵上线第一次跑就抓到申报数没跟包壳节增量的问题——判据在场才有意义，此条为证。
- 门数据（改前/改后各一次，报告 §9 要求）：改前基线 `regress --full --strict` 26/26 绿 0 跳过
  （`_dsh\tmp\regress-before.log`）；改后 `make_fixtures --check` 39 项 FAIL 0、`skill_lint` 0/0、
  `selftest` FAIL 0、`regress --full --strict` 30 格 29 绿 1 红——红格 `entry-interpreter` 系跑册时
  外层多设 `DOC_WORK_LIBS` 让裸 venv 跳过重解，按基线口径单格复跑 1/1 绿（312s），记**测试方环境假红**；
  环境正确即 30/30。新增四格首跑全绿（toc-from-pdf-both / render-kit-forced / wps-channel-label / fill-bad-shape）。
- 修本轮自伤两处（诚实记）：edit 落盘剥掉 5 个 .ps1 的 UTF-8 BOM、py_compile 试跑在 scripts/ 落下
  `__pycache__`——都被 lint 外壳编码与字节码卫生判据当场抓住、当轮修回。判据咬住了自己的作者。
- **卸载=盘上清场（用户指令 2026-12-16 深夜，装机方反馈「删了插件残留一堆」）**：`apply` 返回卸载析构——
  cordis 契约（@deepseek-ai/cordis 4.2.0 lib 源码核读：`typeof effect === 'function' → runner.collect(effect)`）
  把返回函数收进 fiber 析构；dsh-plugin-manager `removeBundle`/停用链都会先停 fiber（源码注释
  "its plugins stop first"），所以应用内卸载必然触发清理。删三处：材料化副本（含戳校验，无戳/戳不认主
  一律保留——撞名保护同原则）、心跳目录、`~/.cache/doc-work`。`pip --user` 库不清（共享资源，README 给
  pip uninstall 指路）。离线盲区（手删 node_modules／改 profile 重启）无 dispose 窗口，README 如实写明
  手动路径。**单测**（mock 两场景）：有戳→dest/心跳/缓存全清；无戳用户目录→保留、心跳照清。
  附带损失如实记：单测跑真 homedir，把本机 `~/.cache/doc-work`（可再生 venv 缓存）一并清了，自用副本
  本体 28 脚本＋SKILL＋`_tmp\regress` 核验无损。
- tarball（终版，含卸载清场）：`dsh-plugin-doc-work-0.1.14.tgz` **600,811 B**、
  sha1 `f837a709b43021c8f00315128f95baa6b1ce83eb`；payload 70 项、零 `.pyc`/`_tmp`。
  历史作废值依次：599,025/3db053b2（首轮）→ 599,047/a0f7e37d（包壳定稿）→ 本终值。
- **GitHub 已推验（2026-12-16 深夜，ssh-over-443 通道，insteadOf 未动因 push URL 已是 ssh）**：doc-work
  `d579bd6..cb2885f` main＋新 tag `v0.1.13`；封装仓 `21601ad..110279e` main＋新 tag `v0.1.14`；
  `ls-remote` 直验四指全等本地。npm 发布 22:5x 执行（whoami＝12lai12，publish 回 ✅），约 15 分钟 staged 后
  放行：**`latest=0.1.14`、`dist.shasum=f837a709b43021c8f00315128f95baa6b1ce83eb` 与本地 tarball sha1 全等**；
  packument 与制品分两步放开（0.1.13 同款滞后），制品 HEAD 由轮询确认 200 为终判。npmmirror PUT sync 已受理
  （ok=true）。凭证 `%TEMP%\dsh-npm-auth-0114.ini` 已删并核验不存在。
- **自用副本永久停同步**（2026-12-16 用户拍板，长期规矩，见 项目档案 §5 纪律四）：修插件的动因是反馈者报问题→改完发出去给用户用；自用那一套已契合——今后任何版本、任何理由都不再动 `_dsh\skills\doc-work`＋`_dsh\scripts\doc-work`，要同步只在用户主动开口时做。本轮曾按旧 runbook 先行同步，已全部回滚（回滚源 `_dsh\备份\doc-work-自用隔离前-20261216-124740`，回滚后私门 lint 0/0、quick 15/15 复验绿）。
- [ ] **待用户动作**：① ~~撤销本次 npm 令牌（曾明文进会话）~~ （12-27 凭据口径变更作废）；② 市场条目文案两处「26 格」在目录仓，需随 PR 更新（MARKET-COPY 已改 30 格）；③ npm 放行验讫后收尾：npmmirror PUT sync、市场 npm 映射按 02:23 UTC 日探复查 `npm` 字段。

## v0.1.15（2026-12-17）——payload 升到 doc-work v0.1.14（第 10 份 F1–F6 收口＋D3 补修＋第 11 份清场修正）

- 触发：三份评测材料同日到位——第 9 份 `dsh-plugin-doc-work-v0.1.13-原例测试报告.docx`（附 `docwk-regress-full-26格-20261216.log`：满档 26 格绿在第二台机器复现，另抓 toc 链 D1/D2/D3）；第 10 份 `docwork-v0.1.14-原始证据.zip`（内嵌 `dsh-plugin-doc-work-v0.1.14-使用报告.docx`＋128 文件原始证据：F1 渲染挂死九组对照、F2 别名带参崩、F3 fill 三种假绿、F4 toc-patch 全 miss 退 0、F5 超时不透出、F6 setup 副作用）；第 11 份 `v0.1.14-卸载清场实测.docx`（0.1.14 的「卸载自动清场」宣称在 DSH 0.3.0-rc.3 上不成立）。原件均已归档 `文档\插件评测\`。
- 本机复核（纪律二）三条修正记账：① 第 9 份 D3 上轮 CHANGELOG 未点名、物化码核对确认 `decode_title` 无 BOM 仍 latin-1——判「漏修」，本轮补（启发：偶长＋高字节 00 对或 ≥1/3 低字节出拉丁可显区→UTF-16BE，纯 ASCII 偶长不误伤）；② 第 10 份 F2 修崩点之外另有连带——`--keys 一、,二、` 经 pwsh -File 绑成单元素数组，修完崩溃仍静默零命中，word_measure.ps1 内逗号拆真（评测报告没走到这层，名册 `measure-alias-args` 格 PG= 逐键断言钉死）；③ 第 11 份的机制判定不依赖读码——cordis 层 `typeof effect === "function" → collect` 契约属实（asar 内 lib/types/fiber.js 核读），但 DSH 0.3.0-rc.3 市场停用/卸载两路径实测不触发析构（fiber 消失＋时间戳停在安装时刻的铁证），宿主 bundle 注释已剥、grep 不到调用点。**修法一律不依赖宿主未来行为**：清场正路=材料化副本自带 `docwk.py sweep`（卸载后恰还跑得动），析构注册保留作前向兼容。
- 封装侧两处随改：`materialize()` 命中已存在目录时增校验 `stamp.plugin`——他人戳一律按 conflict 处理（堵第 11 份附带发现的「他戳劫持」，也让 uninstallSweep 的「戳不认主，保留」分支重新可达）；README「卸载」节宣称撤回、改两步手动（先市场卸载、后 `sweep --yes`），「撞名保护」节补他人戳口径。
- payload＝上游 v0.1.14（**b20b927**）去 `tools/`：**76 文件**（`git archive v0.1.14` 逐文件 `hash-object` 对账，加包壳节前 mismatch=0）；三口径 76/1,104,390（git 树）、75/1,104,256（npm，剥 .gitignore 134B）、72/1,102,337（装机，再跳 .github 1,919B），`check-version.mjs` 三方同号 **PASS**。
- 门数据（终树，本机＝Office 16＋WPS 12 双套件＋Kit）：`skill_lint` 0/0（ps1 8/8 带 BOM、SKILL 140 行、pitfalls 122 行含新 §18）；`selftest` FAIL 0（20 项，含 sweep 归属判定 4 项：dry 不删/他人戳留/无戳留/--yes 删认主三处）；`make_fixtures --check` 形态断言 41 项 FAIL 0；`regress --full --strict` **33 格绿 33／红 0／跳过 0**——新增三格（`fill-bad-mode`/`toc-patch-missing`/`measure-alias-args`）首跑全绿。`entry-interpreter` 本轮两次中间整册判红均为外层多设 `DOC_WORK_LIBS` 的环境假红（与 0.1.14 轮同因、同归因），终轮基线口径（只设 `DOC_WORK_TMP`）整册直接绿。**发布副本内复跑**：doctor 三行＋格=33、selftest/lint 全绿、跑完 payload 仍 75 文件未脏、零 .pyc。F5 无真挂死环境，以进程内 monkeypatch 触发超时分支验证 T_* 行透出（临时探针已删）。
- tarball：`dsh-plugin-doc-work-0.1.15.tgz` **645,737 B**、sha1 `97c9866be6aaa7666b0440643c9c5bfc87ebfb49`；解包复核 79 项、payload 75 项、零 .pyc/`_tmp`/`.gitignore`。
- npm **0.1.15 已发布（2026-12-17 16:3x）**：用户供令牌→临时 userconfig `%TEMP%\dsh-npm-auth-0115.ini`（工作区外）→`pnpm publish .\dsh-plugin-doc-work-0.1.15.tgz --access public --no-git-checks --registry https://registry.npmjs.org` 回 ✅（rc=0，whoami＝12lai12）。**线上门牌经 npmmirror 反证闭环**：`latest=0.1.15`、版本行 `shasum=97c9866be6aaa7666b0440643c9c5bfc87ebfb49` 与本地 tarball sha1 **全等**、time=12-17 08:33:38Z（受理当刻）、镜像制品 `HEAD 200`＋Content-Length 645,737B 同字节——镜像只回显 npmjs 已正式受理的版本，本轮**未卡 staged**。镜像无需 PUT sync（已自动跟上）。
- npmjs **直连补验留后**：验证时点 `registry.npmjs.org` 本机整域超时（`-/ping` 20s 不通，npmmirror/github 均通——域级连通问题非配置问题，与 GitHub 曾整域断同型）。补验判据一条：网络回后 `Invoke-RestMethod https://registry.npmjs.org/dsh-plugin-doc-work` 出现 `versions['0.1.15'].dist.shasum=97c9866b…` 即全通，不改任何已发事实。
- 鉴权收口：临时 userconfig 发布后即删并核验不存在（`Test-Path` False）。~~**待用户**：本次令牌曾明文进会话，请在 npm 网页端撤销重建~~ （12-27 凭据口径变更作废）。
- [ ] **待用户动作**（0.1.15 已发布，本条改剩收尾）：① ~~撤销本会话明文令牌（npm 网页端）~~ （12-27 凭据口径变更作废）；② 市场目录文案两处「26 格」随 PR 更新（MARKET-COPY 已改 33 格）；③ npmjs 域恢复后跑「直连补验」一条判据；④ 市场 npm 映射按日探复查缓存条目 `npm` 字段非 null；⑤ 0.1.14 的「自动清场」旧宣称若在市场缓存仍活着，发布说明里按本节口径覆盖。

## v0.1.16（2026-12-26）——探测跨进程缓存「装完即用、之后零探测」

- 触发：两仓 12-25 自盘删除后由用户拍板重开，0.1.15 经 npmjs 官方源恢复；同日用户重装 WPS（12.1.0.30321），发布线首次双套件真机验收。开发账自该档案 §20 迁入（见下）。

### 开发账（自《doc-work-项目档案》§20 迁入）

- **动因**：用户实测发布线「每任务全量双通道探测，光检查就吃 1M 级上下文、太慢太重」；前一晚人肉维护的本机口径档正是「环境指纹缓存」的手工版——本把它产品化进发布线。用户同日重装 WPS（12.1.0.30321），发布线首次具备双侧真机验收条件。
- **改动面**（只动 payload 探测层与默认路径，25 子命令与判据不动）：`docwk.py` 新增 `channel` 子命令（一行通道结论，`--json` 机读）；探测结果落盘 `~/.cache/doc-work/env.json`（与 sweep 同根＝卸载即清），环境指纹纯进程 winreg（9 ProgID CLSID／Word.CurVer／C2R 版本／App Paths＋kwpsconvert 在否／解释器身份），正结果 TTL 14 天、负结果 600 秒；`DOC_WORK_CACHE` 指目录或 `=off`；`--refresh` 强制重探；`_cap_retry` 对盘缓存假阴性首次重试作废重探一次；`doctor` 加 `CACHE` 行。SKILL 前置检查 doctor→channel、脚本索引登记；references/environment.md 加缓存契约条；名册 33→35（full `channel-roundtrip`、quick `cache-selftest`）。
- **门数据（净环境终版）**：`lint` FAIL 0／WARN 0；`selftest` FAIL 0（含缓存 8 条合成判据）；`regress --full` **35/35 绿 0 红 0 跳**——7 个 `wps-*` 格项目史上首次真机跑通（本机装 WPS 后），`channel-roundtrip` 隔离目录三态通过。
- **实测数据**：channel 真探 28.1s → 缓存命中 0.168s；本机 WPS 在 `D:\WPS Office\12.1.0.30321\office6`（非系统盘自定义目录，App Paths 探针命中、免 26 盘 glob 兜底）；K 前缀 ProgID 注册只在 HKCU，与 WPS-COM 已证实差异表逐条吻合。
- **本次自咬三处（教训入账）**：① `apply_patch` 的上下文模糊匹配会按补丁文本改写现场缩进——selftest 插入块整体错 4 格、两行原上下文被洗坏，靠进程内脚本整段修复（教训：往带缩进的 Python 块里插代码，hunk 上下文必须逐字符核对，或改用 edit 锚点法）；② `python -m py_compile` 在技能 scripts 树长 `__pycache__` 被 lint 字节码卫生判红——§15 同款坑换了个入口再咬一次；③ 名册追加格时把旧末格的 close 当上下文又补了一行带逗号 close，重复闭合 JSON 断（改前格数对账、改后 `ConvertFrom-Json` 复验，两步都省不得）。
- **假红归因留案**：首轮 full `entry-interpreter` 红——执行环境带着 `DOC_WORK_LIBS`（docwk.py:143 以该变量为「跳过解释器重解」信号，本格要的恰是裸解释器走重解）；清 env 单格复跑 25s 绿。与 §15「先清全套再复验」同根，属跑法错误非代码回归。
- **边界决策（未动码）**：封装层 apply 期是否加一次性预热探测——index.js 设计要点 5 白纸黑字「别再随手把自动自检加回 apply」（历史动因：分钟级试探阻塞宿主启动＋detached 场景限制）；缓存化后首次成本已降到 28s 级且不阻塞，fire-and-forget 预热技术上可行，但推翻既有拍板需用户定夺，本次不擅动。
- **待办**：① 发版工具层缺口（当日已随两仓 clone 补齐，见发布账）——npm 恢复件无 git 历史/无 prepack 哨兵，发版前从 GitHub `12lai12/dsh-plugin-doc-work` 浅克隆补齐（花名册重开节已记）；② 本机口径档「WPS 侧无／WPSCLI=missing」两条已过时——遵用户「本机自用线不动」指令，仅在此记事实，待用户发话再改档。

### 落位与收尾补充（自 §21 迁入，通道/凭据两条与发布账重复，已并）

- 两仓整树（带 `.git`）落位 `我开发的插件\_开发中\doc-work\` 与 `\dsh-plugin-doc-work\`，§20 待办①发版工具层缺口清零；封装仓内旧档案副本随 release 提交移出版库（真值只留本文件）。
- 《插件发布手册》本档发布时已不在受管目录（用户 12-26 重组：通用流程移 `_dsh\skills\plugin-release\`，末次备份 `_dsh\备份\插件发布手册.md-20261226-185830.md`）；双仓细节按备份 §7＋skill 执行，无卡点。
- 本机装载链不适用：该线从未走插件安装（profile 无登记，自用副本住 customSkillDirs 线），无重启验收项。

- 真源＝doc-work **v0.1.16（a4aa383）**：门数据 lint 0/0、selftest FAIL 0（含缓存 8 条合成判据）、`regress --full` **35/35 绿 0 红 0 跳**（7 个 wps-* 格史上首跑全绿）。
- 封装 **b4978cd**：payload＝`git archive v0.1.16` 去 tools/，**76/76 逐 blob hash-object 对账全等**，本版无包壳增补；三口径 76/1,120,141、npm 75/1,120,007、装机 72/1,118,088；`check-version.mjs` 哨兵 PASS。另按 §18 档案迁址决定把仓内旧 `doc-work-项目档案.md` 移出版库（真值住工作区）。
- tarball：`dsh-plugin-doc-work-0.1.16.tgz` **652,792 B**、sha1 `06b6df8eefe513a3bb81910a6ef56b50de4e0d63`；解包 80 项＝79＋根 LICENSE（1f32458 入仓后 npm 自动随包）；本机痕迹（工号/盘符路径）命中 0、违禁文件 0。留档 `下载\`。
- GitHub：双仓 main+tag 经 **SSH** 推送并 `ls-remote` 核验（本机 ghfast 代理 DNS 已死；x-access-token 形态的 https 直推中途被连接重置）。
- npm：捆绑 node 跑 npm-cli 12.2.3（`--userconfig`/`--cache` 隔离于 %TEMP%，不碰全局 npmrc），publish rc=0。三判据第 ~12 分钟齐：packument latest=0.1.16；线上 dist.shasum＝本地 sha1＝下载件 sha1 全等；制品端点 200 且 652,792B 等长。
- npmmirror：PUT syncs 受理（state=waiting）→95 秒复核 latest=0.1.16、shasum 追平 MATCH=True。国内侧（DSH 默认镜像）可装。
- dsh-market：条目 zh/en 各加「装完即用、之后零探测」句（465→560 字符），Contents API 提交 fork main（9d30232e）→ **PR #26839** 待人工合并＋日探切源。踩坑记录：跨仓 PR 的 head 必须写 `12lai12:main`，裸 `main` 会被判成上游自身分支报 422「No commits between main and main」。
- 鉴权收口：临时 userconfig 与 cache 发布后即删并核验不存在；工作区内 gh/npm 令牌文件随 rel\ 临时目录清除。~~**两令牌曾明文进会话，用户侧应轮换或撤销。**~~ （12-27 凭据口径变更作废）。

## v0.1.17（2026-12-30）——输出目录保护＋探测缓存守卫，单仓改线首版

- 触发：外部评审 walkinglabs/awesome-deepseek-harness-plugins#184（2026-12-29 sanbuphy）指出 `word_pagepng.ps1` 无条件递归删调用方 `-OutDir` 属数据丢失面，并以此为收录前置；同日跑回归时暴露 `docwk.py` 探测缓存守卫缺陷。
- 本版同时执行 12-26 拍板的单仓改线：删 `package.json` 的 `docWork.*` 双仓字段；`check-version.mjs` 收敛为单仓断言（包版本＝payload CHANGELOG 首版），三口径计数降级为同屏打印。
- **`files` 白名单补 `LICENSE`**：0.1.16 及以前的包内根本没有 LICENSE（npm 只强制打进 `package.json`／README），坐实了 dsh.so 报「未找到许可证」的成因（见《收录推广台账》那条）。本版起解包 80 项。
- 开发账：
  - **输出目录三道闸**：不存在→交给渲染器自建；存在且为空→删空壳；存在且非空→默认拒绝并退 5，须显式 `-Overwrite` 才清。新增退出码 5 并入 `.SYNOPSIS` 退出码表。
  - **五例存活测试** `scripts/test-outdir-guard.ps1`（仓库侧门禁，不随包出厂）：拒绝覆盖／同名是文件／成功预览／授权覆盖／失败渲染，真机全绿，断言无关文件在成功预览与失败渲染下都不被删。
  - **`_env_load()` 守卫修正**：原以 `'office' in _CAPS` 短路，而 `_cap` 失效分支会单独 `_CAPS.pop` 掉键，被摘掉的 `wpscli` 永补不回 → `_wpscli()` 取键 `KeyError`，回归整轮崩断在第一个金山格（满档 35 格只跑完 20、退码 2）。改为两键齐备才短路，取值加固 `.get()`。
- 门禁实测：`lint` FAIL 0／WARN 0（`ps1=8 带BOM=8`）；`selftest` FAIL 0；`regress --full --strict` **cells=28 绿=28 红=0 跳过=7**——7 格为纯金山通道，本机 WPS 已卸（App Paths 无 `wps.exe`、`KWPS.Application` 未注册、`channel` 报 `wpscli=none`），属**环境性不可验**而非代码问题，经用户 2026-12-30 拍板按此口径发布；`check-all` 165/0/0；`check-version` PASS。
- 改前备份：`_dsh\备份\word_pagepng-payload-20261229-234032.ps1`、`word_pagepng-本机副本-20261229-234032.ps1`、`docwk-守卫修复前-20261230-001500.py`、`package-0.1.16改前-20261230-001000.json`、`check-version-双仓版-20261230-001200.mjs`。
- GitHub：`main → 56f56c3`，附身标签 `v0.1.17 → 56f56c3`（标签对象 `ebceca0`）；推送走 `ssh.github.com:443`（本机 github.com 的 git-over-https 被 reset，`ls-remote` 三向对账一致后才继续）。
- tarball：`dsh-plugin-doc-work-0.1.17.tgz` **649,609 B**、sha1 `7f1a444656ab751641c035485c1ff9b67819fe40`；解包 80 项（含 LICENSE 与 package.json），零 .pyc／`_tmp`／`.gitignore`。
- npm：**0.1.17 已发布并三判据齐备**（00:2x 本地，第 3 轮命中，约 2 分钟）——`dist-tags.latest` 已切 0.1.17；线上 `dist.shasum` ＝ 本地 tarball SHA1 ＝ 实际下载件 SHA1（`7f1a444656ab751641c035485c1ff9b67819fe40`）；制品端点 GET 200。执行链：拉 `registry.npmjs.org/npm` packument 取 `dist-tags.latest`（12.2.3）→ 解包跑 `npm-cli.js publish <tgz> --userconfig <临时npmrc> --cache <临时cache>`，`whoami`＝`12lai12`，rc=0。临时 npmrc 用后即删并核验不存在。**注意 npm 自报 `total files: 90` 含目录项，本地解包按文件计为 80**，两个口径别混。
- dsh-market：**本次无需改条目**——目录仓 `data/plugins/12lai12__dsh-plugin-doc-work.yml` 现文只讲特性（双套件实量、假绿变红、指纹缓存零探测），未涉输出目录行为，与本版一致。顺带结案 12-16 遗留的「文案两处 26 格」待办：现条目已无格数字样。

## 单仓改线（2026-12-26 用户拍板，即日生效，v0.1.17 起执行）

- **用户原话定调**：dsh-plugin-doc-work 是自始至终唯一的产品；技能真源仓早已主动退役，双仓对账属外部评测驱动的过度工程，此后不再执行。
- **新纪律**：开发直接落 `_开发中\dsh-plugin-doc-work\payload\doc-work\`；发布＝三门（lint/selftest/regress）→ pack（哨兵全本地）→ 推插件仓 → npm → 镜像；真源仓冻结于 tag v0.1.16（a4aa383），仅作 GitHub 档案与 tools/ 取用处——其本地克隆 `_开发中\doc-work\` 已按用户指令于 12-26 删除（删前核验与远端全等、零独有提交），盘上唯一内容源＝插件仓 payload；**不 push 不打 tag，任何会话不得以旧评测判据恢复双仓对账**。插件仓已随单仓改线本地提交 `a65f575`（docs，未推送，随 v0.1.17 一并推）。
- 漂移消除：§16 类环境漂移就此清零——盘上只剩一份发布内容（插件仓 payload\doc-work\）。本档案（含改名提交）连同 `a65f575` 随 v0.1.17 一并推送，不为其单独推送。
- 教训入册：外部评测的建议是输入不是需求；结构决策与用户本意冲突时，以用户本意为准，执行者有义务当场把漂移摆出来问，而不是照记录继续加固。
- v0.1.17 bump 待办：删 `package.json` 的 `docWork.*` 双仓字段；`check-version.mjs` 简化为单仓断言（包版本＝CHANGELOG 首版，三口径计数降级为提示）。

## 对外声明与首屏整备（2026-12-30，四仓统一，用户授权直推）

- 口径：README 首屏＝定位语（省你一个下午／想做自己的适配）→ 用法 → 文末 star 语（原话「如果能够节约你一下午的时间，或者让你得到很多的启发，就给我留一颗心」的成稿）；版本流水与试错史**整体迁出 README**，不删减。
- 本仓：原 README「版本绑定」巨段（含 0.1.16–0.1.13 四段加粗标记与更早叙述）逐段无损迁至新建根文件 `CHANGELOG.md`（迁移前后按段比对通过，远端 4,947B）；README 首屏改为「版本与历史」三行＋指针。推送 `b8db2ce`（main，仅 README.md/CHANGELOG.md，payload 的 v0.1.17 在制品未卷入）。
- 其余三仓（各自档案不另开节，账在本节）：dsh-doc-write-gate `9f98e02`（README.md/README.zh.md 加定位语＋star 语）；dsh-bulk-session-delete `e7f8328`（经临时 worktree 只动 main 线，本机自用线未触）；doc-work `67b81ca`（定位语＋star 语＋「维护已迁移至本插件仓」横幅＋「装前必读」挪出首屏）。
- doc-work 冻结线说明：12-26「不 push 不打 tag」禁的是双仓对账与代码恢复，本轮为**用户点名的四仓声明整改**，只提交 README 文档一条，代码树与 tag v0.1.16（a4aa383）未动，不构成双仓复活；其 README 横幅现即指向本仓为唯一发布线。
- GitHub About 四仓统一中英双语（gh api PATCH --input 落地并回读全等）；写闸旧文案里「三种格式来源」的过期口径就此消失。
