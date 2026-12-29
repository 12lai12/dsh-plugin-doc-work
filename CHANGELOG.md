# 更新历史 · dsh-plugin-doc-work

> 封装线逐版账目：每版收了哪份外部评测、动了哪些判据、踩了什么坑。本文件自 README「版本绑定」一节整体迁出，**内容未删减**；README 首屏只留版本口径。

## 版本口径（0.1.16 时点）

payload 的 doc-work 树 ＝ 上游 v0.1.16 去掉 `tools/`（commit a4aa383），**76 文件 / 1,120,141 B**（`fixtures/` 名册样本已随包，安装副本也能跑 `regress`）。三口径以实际为准（外部评测 P3-1 曾指出单口径必让装机者自检踩空）：npm 发布包 **75 / 1,120,007 B**（npm 一律剥 `.gitignore` 134B）；装机副本 **72 / 1,118,088 B**（再跳 `.github` 三件/1,919B，见 index.js SKIP_DIRS）——三个数由 `check-version.mjs` 同屏断言，声明与实况不符 pack 即中断。

## 单仓改线（2026-12-26，用户拍板）

**2026-12-26 单仓改线（用户拍板）**：自 v0.1.17 起 `payload\doc-work\` 即源码本体——开发、发布都在本仓，不再从上游真源仓导出；真源仓 `12lai12/doc-work` 冻结于 tag v0.1.16 仅作档案（tools/ 取用处），双仓对账废止，`docWork.*` 字段与哨兵双仓断言于 v0.1.17 提交时一并简化。以下为 0.1.16 及以前的双仓旧账，保留供对历史版本。0.1.5 起本包版本号与 payload 的 doc-work 版本号**同号**（stamp 里的 `pluginVersion` 即特性基线，外部按它判版本，不必再对照两个号）；漂移由 `scripts/check-version.mjs` 在 `prepack` 拦下（断言包版本＝docWork.version＝payload CHANGELOG 首版，且 payload 实际文件数/字节数＝`docWork.payload` 写的口径，任一不符退 1 中断打包发布）。

## 0.1.16 ＝ doc-work v0.1.16（探测跨进程缓存）

「装完即用、之后零探测」落地——新增 `docwk.py channel` 一行通道结论（SKILL 前置检查从 doctor 换成它），探测结果随环境指纹落盘 `~/.cache/doc-work/env.json`（正 14 天／负 600 秒 TTL，`--refresh` 强探、`DOC_WORK_CACHE=off` 关盘层），实测 28.1s→命中 0.168s；名册 33→35 格；双套件真机全量回归 35/35 绿 0 跳；payload 本版为纯 archive（无包壳增补）。

## 0.1.15 ＝ doc-work v0.1.14（第 10 份外部评测 F1–F6 收口）

别名带参即崩（`_measure_pass` 的 str+list，连带 `--keys` 逗号拆真）、`fill --packs` 三种静默假绿（未知 mode／frag 空 old／para 非数值）逐条判红退 1、`toc-patch` 全 miss 不写文件退 1 给 run 拆分出路、render 中间 PDF 离开 %TEMP%（`EXPORT_TMP=` 契约行＋四路径清理，九组对照挂死判据入 pitfalls §18）、render 超时透出子进程 T_* 行、`setup` 开口报影响面、第 9 份 D3 补修（无 BOM 的 UTF-16BE 书签标题，物化码核对确认上轮未修）；另按第 11 份评测撤回「卸载自动清场」宣称——DSH 0.3.0-rc.3 实测停用/卸载链不回调插件析构，清场改显式 `docwk.py sweep`（只删戳认主），materialize 增戳归属校验堵他人戳接管。名册 30→33 格、样本 +5。

## 0.1.14 ＝ doc-work v0.1.13（第八份实测修复）

三条 P1 全修——`toc-from-pdf` 死链（缺 import os、无书签 max 空崩、`/A(GoTo)` 书签页码全空）、Kit 降级渲图 EEXIST 空手退 3、`wps-convert` 命中微软侧串标 `CHANNEL=wps-com`；三条 P2（原生 .wps/.et/.dps 经入口可达、`fill --packs` 形态错不再假绿/裸栈、`word-measure`/`pptx-measure` 入口别名）；七条 P3（含 PAGE 域 fldSimple 形态、fitz 警告静音、PDFLIBS 点名缺库后果、退码读法附注）；名册 26→30 格（四条 P1/P2 盲区各钉一格，样本 +2）。

## 0.1.13 ＝ doc-work v0.1.12（WPS 适配）

WPS 从「判为不可用」升为正式 COM 通道（`office_suite.ps1` 统一判族与收尾，`CHANNEL=wps` 与 `CHANNEL=word` 分列口径），新增 `wps-convert`（金山自带命令行，免 COM，吃 .wps/.et/.dps），修定序判据的命名空间盲区与 `_reap_word_pids` 的元组缺陷（后者使 v0.1.10 起承诺的按 PID 收尾从未生效），名册 20→26 格；0.1.12/0.1.11 为发布卫生版（样本元数据与措辞中性化，技能行为零改动）；0.1.11 包壳修市场 npm 映射；0.1.10 收第六轮复测残留（代码段格式判据、样式继承字号出声）与 v0.1.7 装机实测通道层十条（子脚本执行策略旁路、壳三级兜底、Word 超时按 PID 收尾、doctor 探针、入口口径、lint 对齐），名册 20 格。0.1.8 收第五轮复测：重解路径的丢退码／丢引号／标记被子进程继承三条静默一次收口（`os.execv`→`subprocess.call`），外加代码段误判、`DOC_WORK_PYTHON` 文档口径、章号夹空格、裸 venv 替身两处——改动全在那一条路径上，名册不新开格（判据并进 `entry-interpreter`，三步升五步）。上游 commit 见 `docWork.commit`。
