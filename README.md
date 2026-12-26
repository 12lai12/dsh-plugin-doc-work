# dsh-plugin-doc-work

doc-work（办公文档作业技能）的 DeepSeek Harness 插件封装。装完即用：
不需要从 GitHub 取源、不需要设置任何环境变量、不需要手工往技能目录放文件。

## 版本绑定

payload 的 doc-work 树 ＝ 上游 v0.1.16 去掉 `tools/`（commit a4aa383），**76 文件 / 1,120,141 B**（`fixtures/` 名册样本已随包，安装副本也能跑 `regress`）。三口径以实际为准（外部评测 P3-1 曾指出单口径必让装机者自检踩空）：npm 发布包 **75 / 1,120,007 B**（npm 一律剥 `.gitignore` 134B）；装机副本 **72 / 1,118,088 B**（再跳 `.github` 三件/1,919B，见 index.js SKIP_DIRS）——三个数由 `check-version.mjs` 同屏断言，声明与实况不符 pack 即中断。**0.1.16 ＝ doc-work v0.1.16（探测跨进程缓存）**：「装完即用、之后零探测」落地——新增 `docwk.py channel` 一行通道结论（SKILL 前置检查从 doctor 换成它），探测结果随环境指纹落盘 `~/.cache/doc-work/env.json`（正 14 天／负 600 秒 TTL，`--refresh` 强探、`DOC_WORK_CACHE=off` 关盘层），实测 28.1s→命中 0.168s；名册 33→35 格；双套件真机全量回归 35/35 绿 0 跳；payload 本版为纯 archive（无包壳增补）。**0.1.15 ＝ doc-work v0.1.14（第 10 份外部评测 F1–F6 收口）**：别名带参即崩（`_measure_pass` 的 str+list，连带 `--keys` 逗号拆真）、`fill --packs` 三种静默假绿（未知 mode／frag 空 old／para 非数值）逐条判红退 1、`toc-patch` 全 miss 不写文件退 1 给 run 拆分出路、render 中间 PDF 离开 %TEMP%（`EXPORT_TMP=` 契约行＋四路径清理，九组对照挂死判据入 pitfalls §18）、render 超时透出子进程 T_* 行、`setup` 开口报影响面、第 9 份 D3 补修（无 BOM 的 UTF-16BE 书签标题，物化码核对确认上轮未修）；另按第 11 份评测撤回「卸载自动清场」宣称——DSH 0.3.0-rc.3 实测停用/卸载链不回调插件析构，清场改显式 `docwk.py sweep`（只删戳认主），materialize 增戳归属校验堵他人戳接管。名册 30→33 格、样本 +5。**0.1.14 ＝ doc-work v0.1.13（第八份实测修复）**：三条 P1 全修——`toc-from-pdf` 死链（缺 import os、无书签 max 空崩、`/A(GoTo)` 书签页码全空）、Kit 降级渲图 EEXIST 空手退 3、`wps-convert` 命中微软侧串标 `CHANNEL=wps-com`；三条 P2（原生 .wps/.et/.dps 经入口可达、`fill --packs` 形态错不再假绿/裸栈、`word-measure`/`pptx-measure` 入口别名）；七条 P3（含 PAGE 域 fldSimple 形态、fitz 警告静音、PDFLIBS 点名缺库后果、退码读法附注）；名册 26→30 格（四条 P1/P2 盲区各钉一格，样本 +2）。**0.1.13 ＝ doc-work v0.1.12（WPS 适配）**：WPS 从「判为不可用」升为正式 COM 通道（`office_suite.ps1` 统一判族与收尾，`CHANNEL=wps` 与 `CHANNEL=word` 分列口径），新增 `wps-convert`（金山自带命令行，免 COM，吃 .wps/.et/.dps），修定序判据的命名空间盲区与 `_reap_word_pids` 的元组缺陷（后者使 v0.1.10 起承诺的按 PID 收尾从未生效），名册 20→26 格；0.1.12/0.1.11 为发布卫生版（样本元数据与措辞中性化，技能行为零改动）；0.1.11 包壳修市场 npm 映射；0.1.10 收第六轮复测残留（代码段格式判据、样式继承字号出声）与 v0.1.7 装机实测通道层十条（子脚本执行策略旁路、壳三级兜底、Word 超时按 PID 收尾、doctor 探针、入口口径、lint 对齐），名册 20 格。0.1.8 收第五轮复测：重解路径的丢退码／丢引号／标记被子进程继承三条静默一次收口（`os.execv`→`subprocess.call`），外加代码段误判、`DOC_WORK_PYTHON` 文档口径、章号夹空格、裸 venv 替身两处——改动全在那一条路径上，名册不新开格（判据并进 `entry-interpreter`，三步升五步）。上游 commit 见 `docWork.commit`。
**2026-12-26 单仓改线（用户拍板）**：自 v0.1.17 起 `payload\doc-work\` 即源码本体——开发、发布都在本仓，不再从上游真源仓导出；真源仓 `12lai12/doc-work` 冻结于 tag v0.1.16 仅作档案（tools/ 取用处），双仓对账废止，`docWork.*` 字段与哨兵双仓断言于 v0.1.17 提交时一并简化。以下为 0.1.16 及以前的双仓旧账，保留供对历史版本。0.1.5 起本包版本号与 payload 的 doc-work 版本号**同号**（stamp 里的 `pluginVersion` 即特性基线，外部按它判版本，不必再对照两个号）；漂移由 `scripts/check-version.mjs` 在 `prepack` 拦下（断言包版本＝docWork.version＝payload CHANGELOG 首版，且 payload 实际文件数/字节数＝`docWork.payload` 写的口径，任一不符退 1 中断打包发布）。

## 装好之后

- 技能自动出现在插件页/技能目录（触发条件：任务涉及 .docx/.pptx/.xlsx/.pdf 的制作、修改、转换、核验、内容提取）。
- 落点：`~/.dsh/skills/doc-work`（DSH 用户技能根，默认发现根——本插件不写 `customSkillDirs`）。
- 装完想验本机可用通道，跑一句（0.1.16 起首次真探约 5-30 秒，Word 试探可能到分钟级；之后毫秒级读缓存）：`pwsh -File "$HOME\.dsh\skills\doc-work\scripts\docwk.ps1" channel`——回一行 word/excel/ppt/wpscli/src。要全量报告（WORD_COM / KIT / SOFFICE / PYLIBS / PDFLIBS 与推荐通道）在失败排查时跑 `... doctor`，同根缓存、命中不再起探测子进程。插件不做自动首启自检：宿主内 spawn shell 属无控制台场景，与用户交互入口不同源，凭证会失真（详见 index.js 头注 5）。
- 插件不联网、不装任何东西；PDF 扩展补齐只在用户显式跑 setup_pdf 时发生。
- 生效需要重启一次 DSH（与市场安装的重启要求一致，无额外步骤）。

## 两档能力

| 档位 | 覆盖 | 条件 |
|---|---|---|
| 装完即用 | Word/PPT/Excel 全套作业 + PDF 基础读取（启动器优先走 DSH 捆绑 Python，自带 python-docx / python-pptx / openpyxl / lxml / Pillow） | 无需任何安装 |
| 一键补齐 | 核心差件 pymupdf（render 出图靠它）＋ PDF 扩展：pdf2docx / pdfplumber / rapidocr（离线 OCR）/ reportlab / docxtpl | 跑一次 `docwk.ps1 setup`（或直接调 setup_pdf.ps1，`-Core` 只补核心档） |

```powershell
# 一键补齐（PowerShell 5.1 或 7 均可；解释器自动发现，装进 pip --user，路径由 python 自算，全程无环境变量）
# 或直接：pwsh -File "$HOME\.dsh\skills\doc-work\scripts\docwk.ps1" setup
pwsh -File "$HOME\.dsh\skills\doc-work\scripts\setup_pdf.ps1"
# 默认阿里源；脚本内置 阿里→清华→默认 PyPI 三源回退，全部失败才报错（清华可能缺较新 wheel，实测 2026-12）。
pwsh -File "$HOME\.dsh\skills\doc-work\scripts\setup_pdf.ps1" -Index ""
```

脚本会打印所用解释器、包清单、落盘体积（MB）与逐库 import 结果；跑完用 `docwk.ps1 doctor` 复核，应显示 PDFLIBS=ok。

**约定：一切命令走 `docwk.ps1` 入口，不要直接调 `docwk.py` 或裸 `python`**——`docwk.py` 跟随调起它的解释器，直接 `python` 会撞上「PATH 里那套没装依赖」的经典坑（`docwk.ps1` 按 DOC_WORK_PYTHON → 宿主捆绑 → PATH 的顺序自发现——捆绑优先是 v0.1.4 起的外测结论，DSH 派生子进程里这两个环境变量实测都在）。

## PowerShell 版本

- `setup_pdf.ps1` 与 `docwk.ps1` 在 Windows PowerShell 5.1 与 pwsh 7 下均可用（payload＝上游 v0.1.4，两壳实测 doctor 皆 rc=0 且 PY= 命中捆绑解释器）。
- 历史坑：上游 v0.1.2 及以前的 `docwk.ps1` 在 **5.1** 下会假报 `NO_PYTHON`（5.1 传原生参数会切坏 python 片段里的内层双引号）。若你在旧副本上见到「没找到可用的 Python」而机器上明明有，升级本插件即解。

## 升级与一致性

- 材料化带内容戳：戳合时重启 N 次都零改写（**不扫描、不清孤儿**，这是设计）；仅插件升级（payload 变更）那一次做覆盖式同步 + 清孤儿。


- `fixtures/` 与 `_tmp/`（用户现造样本/任务中间产物）即使插件升级也永不清理。
- 机器上已有现成 PDF 库（如宿主工作区常驻 `工具/doc-pylibs`、`DOC_WORK_LIBS`、仓库 `libs/`）时，`setup_pdf.ps1` 预检直接放行，不重复下载。

## 不经 npm 的取用方式（GitHub）

本仓库与 npm 包内容同源（payload 即上游 doc-work 某版检出的仓库树）。想绕开 npm 发布链：

- **已实测可用**：下载本仓库（或 releases 里的 tarball）解压，再用官方 `plugin_manager install_bundle target=<本包目录绝对路径>` 安装，重启后生效。
- **尚未实测**：市场安装层走 pnpm 源，`github:12lai12/dsh-plugin-doc-work` 这类规格市场代码是支持的；但 DSH 的 bundle 声明层（`dsh.profile.bundles`）能否直接吃 `github:` 规格我没验过，写在这里只是线索，别当承诺转述。

## 卸载

**0.1.15 起撤回「自动清场」宣称**：第 11 份外部实测（DSH 0.3.0-rc.3）证实宿主的停用/卸载链
**不会回调插件 apply 返回的析构**——0.1.14 那句宣称在当前宿主身上从不发生（析构注册仍留在代码里，
宿主将来支持即自动生效）。卸载改为两步，且正因为宿主不删盘，装好的脚本在卸载后仍然可跑：

1. 市场 / `plugin_manager` 停用或卸载 `dsh-plugin-doc-work`；
2. 清残骸（一条命令，先看再删）：
   `powershell -NoProfile -ExecutionPolicy Bypass -File %USERPROFILE%\.dsh\skills\doc-work\scripts\docwk.ps1 sweep --yes`

`sweep` 不带 `--yes` 是 dry-run，列出三处：材料化副本 `~/.dsh/skills/doc-work`、心跳目录
`~/.dsh/dsh-plugin-doc-work`、脚本缓存 `~/.cache/doc-work`。护栏与升级侧同一原则：
**只删戳认主（带本插件内容戳）的目录**，你自己放的同名目录（无戳/戳不认主）原样保留并出声。
技能副本已被手删时直接手动删上面三个目录；删除被拒是运行中的 DSH 还持句柄，重启后再删。

两类残留不在清场范围，需自理：
- **pip 库**：`docwk.py setup` 装进解释器 user site 的依赖是共享资源，卸载不碰（删了会伤你别的
  Python 工具）。想清账：`python -m pip uninstall pymupdf pdf2docx pdfplumber reportlab docxtpl rapidocr-onnxruntime`。
- **离线盲区**：不经宿主的路径（手删 node_modules、直接改 `dsh.profile.bundles` 后重启）连
  `sweep` 的落点脚本都可能没了——按上面三个路径手动删即可；0.1.13 及更早版本装上的同走这条手动路径。

## 撞名保护

若 `~/.dsh/skills/doc-work` 已存在且不是本插件材料化的（无戳，或戳里 `plugin` 字段不是本包——
0.1.15 起带他人戳同样按撞名处理，不再被静默改写接管），插件**不会覆盖或删除**它，
心跳 `~/.dsh/dsh-plugin-doc-work/heartbeat.json` 会记 `action: conflict`（本机装了个"寂寞"是保护在做事，不是 bug）。处置：自行改名/移走该目录后重启。

## 装不上/「版本被弃用或从未发布」

国内区域市场经 npmmirror 同步新包，存在滞后。校验与手动触发（把包名换成 dsh-plugin-doc-work）：

```powershell
# 1) 看镜像上有没有
Invoke-RestMethod https://registry.npmmirror.com/dsh-plugin-doc-work
# 2) 没有则请求同步（注意是 PUT /-/package/<pkg>/syncs，不是 /<pkg>/sync）
Invoke-RestMethod -Method Put https://registry.npmmirror.com/-/package/dsh-plugin-doc-work/syncs
# 3) 稍候重试安装
```

## 已知限制

- 安装/升级后需重启 DSH 才装载新技能（技能发现按会话快照）。
- 插件本体不代跑 setup_pdf（不联网、不装包是刻意边界）；一键脚本在技能目录里，一条命令的事。
- 版式判真值仍以本机 Microsoft Word 为准（技能自带通道判定：Word COM → LibreOffice Kit → 系统 LibreOffice，降级会打印 CHANNEL=）。

技能本体的行为、判据与坑位说明见仓库 README 与其 SKILL.md（本插件按内容戳原样分发）。
