# doc-work 插件档案（定位 · 设计基线 · 改动台账）

> 对象：技能 `doc-work`（真源仓 `我开发的插件\已归档\doc-work\`，GitHub `12lai12/doc-work`）＋ npm 封装 `dsh-plugin-doc-work`（本目录）。**2026-12-17 项目停开发归档**：两仓自 `_开发中` 移入 `我开发的插件\已归档\`，本档案随仓走，收口与未结四条见 §12。
> 建档动因：第五份外部评测（2026-12-15）复算之后发现——**每轮新缺陷几乎都来自上一轮的修复手段本身**。没有写下"哪些不许动、哪些可以拒收"，下一份报告来时就只能凭感觉决定改不改。本文件就是那个依据。
> 最后更新：2026-12-17 深夜（**停开发·归档**：用户拍板停止开发，两仓移入 `我开发的插件\已归档\`，GitHub 线上状态不动、npm 现行 0.1.15 留线，花名册见同目录 `doc-work-已归档插件.md`（本档案与花名册 12-17 同步改带 doc-work- 前缀），§12 收口。同日前段，本轮收第 9／10／11 三份评测：doc-work v0.1.14＝本包 0.1.15——F1–F6 六条＋D3 补修＋卸载链修正，名册 33 格，两仓已推验、npm 0.1.15 已发验讫（镜像反证闭环，npmjs 直连补验留后）；§3 表 0.1.15 行、§4 台账三行、§11 发布勾即本轮账。此前 2026-12-16 清洗：§10 收编三份闸管文档中的本项目账，§6 指针改内指；此前 2026-12-15 **v0.1.10 已收口待发布**：第六轮复测残留 R1/R2 ＋ v0.1.7 装机报告通道层十条全落行为层，名册 20 格；npm 已发 0.1.10 验讫；上游 push 已完成（github.com 域断，走 `ssh.github.com:443` 新钥通道，ls-remote 直验）。§3 末行、§4 台账 6/7 两行即本轮账）

## 1. 它治什么病

- 一句话：办公文档工具的常见事故不是报错，是**全绿交付了错东西**。本技能把这类静默假绿变成可执行的机器断言，不写 prose 提醒。
- 形态：定标 → 备料 → 执行 → 收口 四段流水线，每段有对应探测脚本；产物必须自证"我扫到了什么、我认不出什么、PASS 还是 FAIL"。
- 四条格式各有一条真值通道：Word 版式与页码只认本机 Office COM；PPT 溢出/越界用 COM 实量（不逐页渲图）；Excel 公式必须过重算才认缓存值；PDF 只出不改内容（改内容走 pdf2docx → fill → Word 导出）。
- 平台依赖面诚实标注在 README/MARKET-COPY 首段：Windows + Microsoft Office 才有版式真值，其它环境自动降级并打印 `CHANNEL=`，降级通道版式不保证。读内容、批量改字、格式核验不依赖 Office。

## 2. 设计基线（坚定不移，不许动）

| # | 基线 | 出处 | 违反它的历史实例 |
|---|---|---|---|
| 1 | 每条判据必须自证：扫到什么／认不出什么／PASS-FAIL；未识别非 0 或 FAIL 即退非 0 | SKILL §3.1 | v0.1.6 的 `outline_missing` 因正则多拼一个右方括号而恒为空——"标题缺 outlineLvl"永不咬人 |
| 2 | FAIL 必须退非 0；**任何把红擦成绿的实现一律按 P1 处理** | SKILL §3.1 | v0.1.7 的 `os.execv` 重解丢退码（第五轮 N1）；同路径还丢参数引号（N2） |
| 3 | 渲染类脚本必须断言 图数＝页数，少一张也算失败 | SKILL §3.2 | 降级通道渲 5 页只出 4 图仍报成功 |
| 4 | 降级必须打 `CHANNEL=` 并写进交付说明；LibreOffice 系直渲不得当版式判据 | SKILL §3.3／§6 | Kit 给无边框表格补灰线、丢细线 |
| 5 | 声明层全绿 ≠ 对：结论涉及线宽/缩进/表宽/折行/打印，必须有一条渲图或结构数值兜底 | SKILL §3.4 | 只看 OOXML 声明判"表格没问题" |
| 6 | 经验准入四条全满足才进技能，**默认动作是不写**；首选出口是改脚本，其次 pitfalls 一行，最后才是档案；个案数值只进档案 | SKILL §4 | 某份稿子的页码/体积被写进技能，换机器即失效 |
| 7 | 只走副本、改前带时间戳备份、交付用新名、事实性空缺（日期/签名）不代填 | SKILL §6 | 直接覆盖原件 |

> 这七条是这个插件区别于"一堆 python-docx 脚本"的全部理由。评测报告若要求**削弱**其中任何一条，属拒收项。

## 3. 版本流水（改了什么 · 被谁触发 · 门数据）

| 版本 | 日期 | 触发来源 | 改动要点 | 修复条数 |
|---|---|---|---|---|
| 0.1.0 | 12-14 | 首次开源 | 总入口 `docwk.py`＋统一退出码；渲染三级通道；`doctor`；名册 `regress`＋`fixtures`；SKILL/references/formats 全套经验；发布卫生并入 `lint`。相对自用版：解释器/Node/Kit/PDF 库/样本/临时目录全改为环境变量＋自动探测，去掉写死路径 | 0 |
| 0.1.1 | 12-14 | 第 1 份外部部署记录 | `.ps1` 缺 BOM、依赖名新旧混写、`-o` 不建目录等部署实测六处 | 6 |
| 0.1.2 | 12-14 | 自用副本回链 | 发布版定为唯一真源；文档与用法行补齐 | 1 |
| 0.1.3 | 12-14 | 自查 | PowerShell 5.1 下 `docwk.ps1` 假报 `NO_PYTHON`（验活片段内层双引号被切坏） | 1 |
| 0.1.4 | 12-15 | 第 2 份外部验收日志 | 两个 P1：`xlsx-recalc` 相对落盘、`GHOST_CLEAN` 诊断行走 stdout（改 stderr）；解释器链改**捆绑优先**；`setup_pdf`/`setup_probe` 收编入仓＋`docwk.py setup` 一键补；依赖拆核心/扩展两档；名册加 recalc 两格含步骤级 cwd | 8 |
| 0.1.5 | 12-15 | 第 3 份外部评测（综合 4/5 推荐安装） | 字节码污染根治——主犯是本技能自己的守门：`skill_lint` 判据 3c 的 `py_compile.compile()` 无视禁用位，改内存编译；入口/启动器双置禁用位并让子进程继承；退三文案改指 `docwk.py setup`；README 首段标注 Office 依赖面。新增 lint 判据 10＋名册 `pycache-hygiene` 格 | 3 |
| 0.1.6 | 12-15 | 自查 | `docwk.py lint` 吞参数（`cmd_lint` 不转 `argv`），"文档与脚本分两处"的自用副本跑 lint 直接 `FileNotFoundError` | 1 |
| 0.1.7 | 12-15 | 第 4 份外部评测（4×P1＋3×P2/P3） | 四条 P1 全落行为层：`is_heading` 改正为非捕获交替并补「十/百」、样式型标题出 `style_only`＋WARN、`normalize` 缺省即修/`--check` 只查、PPT 两行断言回归＋量测规模自证、主入口内建同一解释器候选序（缺库自动重解并打 `[PY]`）。另 `doctor` 逐库报 `PYLIBS`、空参回显 usage、中文占位符放宽、能力探测假阴性收口；名册 **11→18 格**（六格反形态样本） | 15 |
| 0.1.9 | 12-15 | 自查（v0.1.8 自带） | 裸 venv 落点不再可能退回当前目录：新增 `_scratch_root()` 显式解析 `DOC_WORK_TMP`→`TEMP/TMP/TMPDIR`→用户目录缓存→技能目录 `_tmp`；无 TEMP 环境实测落 `%USERPROFILE%\.cache\doc-work`。另：随包名册会在 payload 树里落 `_tmp/`，被 prepack 哨兵判红拦下一次（流程改为临时目录里验包） | 1 |
| 0.1.8 | 12-15 | 第 5 份复测（2×P1＋1×P2＋2×P3） | 重解路径整体收口：`execv`→`subprocess.call`＋`sys.exit(rc)`（治 N1 退码、N2 引号），防环标记改为只进那一个 |
| 0.1.10 | 12-15 | 第 6 份复测残留（R1/R2）＋第 7 份装机实测（3×P1＋3×P2＋1×P3） | 通道层：`PS_HEAD` 子脚本统一带 `-ExecutionPolicy Bypass`（治 P1-1 Restricted 全线假失败＋setup 误诊网络）、`pptx_check` 壳三级兜底（治 P1-2 硬编码 pwsh）、`word_pagepng` 分步计时＋PID 回执＋`AutomationSecurity=3`＋调用方超时按 PID 精确收尾（治 P1-3 孤儿 WINWORD）；判据层：`codefmt` 格式判据（治 R1 多汉字终端行误红）、`outline_inherited` 单列出声（治 R2 样式继承字号漏检）；口径层：doctor 补 `SHELL`/`EXCEL_COM`（P2-2）、入口建议语改实（P2-3）、lint 索引对齐（P3）；另有上轮未发布的 `doctor-identity`/`probe-hygiene` 两格并入本版（共 20 格） | 10 |子进程且本进程 `pop` 摘掉（治 N3 继承）；`used` 并入代码段号（治 N4 误伤）；章号放行夹空格；`_venv_python` 复用前验活＋落点改系统临时目录。`entry-interpreter` 格三步升五步（把重解的退码与引号钉成回归资产）；**不新开格** | 7 |
| 0.1.14 | 12-16 | 第 8 份外部实测（0.1.13 包，P1×3/P2×3/P3×7；WPS 线判「可合」） | 第八份收口版：`toc-from-pdf` 三条路全修（缺 import os／无书签 max 空崩／复算新抓的 `/A(GoTo)` 页码全空）；Kit 降级渲图 EEXIST 链改 `out/_kit` 落盘＋stderr 透出＋PNG=n/n；`wps-convert` 分列口径不再串标（ms 命中打 ms-com）且 `.wps/.et/.dps` 经入口可达、WPS_CONVERT_NONE 文案改报真实缺口；`fill --packs` 两种形态错退 2/退 1 不再假绿裸栈；入口加 `word-measure`/`pptx-measure` 别名；PAGE 域补 fldSimple 形态（根因复算修正：不是扫描面）；fitz FutureWarning 静音；doctor PDFLIBS 七件逐库点名；`setup --help` 回显自身用法；GHOST 预清理 `-Quiet`；index.js 首启自检注释债；**check-version 三口径断言**；名册 26→30 格（四格钉盲区）样本 +2；自用副本按纪律四冻结 | 13 |
| 0.1.15 | 12-17 | 第 10 份评测（F1–F6，附 128 文件原始证据包）＋第 9 份 D3＋第 11 份卸载链 | 六条行为级修复：F2 别名带参 str+list 崩（连带 `--keys` 逗号拆真）；F3 fill 三种假绿逐条判红（未知 mode／frag 空 old／para 非数值，负索引归越界）；F4 toc-patch 全 miss 不写退 1 给 run 拆分出路；F1 渲染中间 PDF 离开 %TEMP%（`DOC_WORK_TMP\pagepng` 或同级旁挂 `_tmp`＋`EXPORT_TMP=` 契约行＋四路径清理＋pitfalls §18）；F5 render 超时透出子进程 T_*；F6 setup 影响面 NOTE＋隔离路线。D3 补修（无 BOM UTF-16BE 书签标题启发式转换，物化码核对确认上轮漏账）。封装侧两条：materialize 戳归属校验（他人戳一律 conflict，堵第 11 份劫持）；README 卸载宣称撤回、清场正路改新子命令 `docwk.py sweep`（缺省 dry-run、只删戳认主、selftest 四判定）。名册 30→33 格、样本 +5 | 9 |
| 0.1.13 | 12-16 | 用户指令「做 WPS 适配」＋先借鉴现成实现（市场 dsh-office／docx-lab／dxpdf，外部 TTNAN／jjchen17／lc2panda） | WPS 升为正式 COM 通道：新增 `office_suite.ps1` 收四处差异（ProgID／进程名／静默／僵尸判据），四条量测线支持 `-App` 与 `CHANNEL=wps` 分列；新增 `wps-convert`＋`wps_convert_com.ps1`（金山 CLI 免 COM 与 COM 另存双引擎，吃 .wps/.et/.dps）；`normalize` 定序改只认 `w:` 命名空间（WPS 的合法 `w14:textFill` 曾被误报 238 项且会被挪位改坏）＋补 `pPr` 首子判据；修 `_reap_word_pids` 元组缺陷（v0.1.10 起承诺的按 PID 收尾从未生效）；名册 20→26 格 | 8 |

- 累计两天 10 版、52 条修复（v0.1.10 十条：通道层 3×P1＋判据层 R1/R2＋口径层 3＋并入上轮未发布的 2）。第 5 轮的三条新缺陷全部长在 v0.1.7 新开的重解路径上——**每修一处就多开一面，这是「改不完」的真实机制**，故 §5 的纪律一改定为「修复不许新开可控面」。密度本身不是问题，**问题是每条修复都在新开一条可控面**（见 §5 纪律）。
- 门数据（v0.1.7 发布机）：`skill_lint` FAIL 0／WARN 0；`regress --full` 18 格（quick 12／full 6）。满档一轮内 17 绿，`pycache-hygiene` 因测试方自己裸 `python -c` 导入 `docwk` 落下 .pyc 判红，清场复绿——**假红归因，不记技能产物**。
- 门数据（0.1.15 发布机，双套件 Office 16＋WPS 12.1.0.30321＋Kit）：`skill_lint` 0/0（ps1 8/8 带 BOM、SKILL 140 行、pitfalls 122 行）；`selftest` FAIL 0（20 项，含 sweep 归属判定 4 项）；`make_fixtures --check` 形态断言 41 项 FAIL 0；`regress --full --strict` **33/33 绿、0 跳过**——新三格首跑全绿；`entry-interpreter` 本轮两次中间整册红系外层多设 `DOC_WORK_LIBS` 让裸 venv 跳过重解（与上轮同因同归因、不改码），终轮基线口径整册直接绿；**发布副本（解包 76 文件）内复跑** doctor 三行＋selftest/lint 全绿未脏、零 .pyc；tarball **645,737B** sha1 `97c9866be6aa…`，解包 79 项、payload 75 项、三口径与哨兵全等。
- 门数据（0.1.13 发布机，同装 Office 16.0.20625 与 WPS 12.1.0.30321）：`skill_lint` FAIL 0／WARN 0；`regress --full --strict` **26/26 绿、0 跳过**（首跑 24 绿 2 红，两处都是本轮改文案造成的判据失配，名册判对、改回后复绿）；`selftest` FAIL 0；`.ps1` 8/8 带 BOM 且 5.1 `PSParser::Tokenize` 零错误；**以上均在发布副本 payload 内复跑一遍**（跑完 payload 仍 69 文件未脏）。
- 封装同号：包 `version`＝`docWork.version`＝`docWork.commit`＝payload CHANGELOG 首版，由 `scripts/check-version.mjs` 在 prepack 断言（0.1.6 起硬约定）。

## 4. 外部评测台账（十一份）

| # | 报告 | 被评版本 | 抓到 | 处置 | 状态 |
|---|---|---|---|---|---|
| 1 | `doc-work部署记录与问题建议.docx` | 0.1.0 | 部署期六处（BOM/依赖名/建目录） | 0.1.1 | 已结案 |
| 2 | `doc-work插件使用日志_2026-12-15.docx` | 0.1.3 | 2×P1（xlsx 相对落盘、诊断行吞 stdout） | 0.1.4 | 已结案 |
| 3 | `dsh-plugin-doc-work 实测评测报告_2026-12-15.docx` | 0.1.4 起 | 包装层三条（版本口径/未上架/字节码）＋文案两条；综合 4/5 推荐安装 | 0.1.5／0.1.6 | 已结案 |
| 4 | `doc-work v0.1.6 实测评测报告_2026-12-15.docx` | 0.1.6 | **4×P1**（判据恒不匹配、样式型落空、normalize 修不可达、两入口解释器口径不一致）＋3×P2/P3 | 0.1.7 全落行为层 | 已结案（第 5 份逐条复算确认七条真落地） |
| 5 | `dsh-plugin-doc-work v0.1.7 修复复测报告_2026-12-15.docx` | 0.1.7 | 新 **2×P1**（N1 重解丢退码、N2 重解丢引号）＋1×P2（N3 防环标记被子进程继承）＋2×P3（N4 代码段被计缺级标题、N5 `DOC_WORK_PYTHON` 文案与实现不符） | 0.1.8 全修（含报告之外的章号夹空格、裸 venv 两处） | 已结案（待第 6 份复测） |

| 6 | `doc-work-0.1.7-实测报告.md`（26726 机装机实测） | 0.1.7 | 通道层 **3×P1**（子脚本被执行策略全线拦死＋setup 误诊网络、`pptx_check.py` 硬编码 pwsh、Word 渲图 300s 超时＋遗留孤儿 WINWORD 下次误杀）＋3×P2（KIT 探测根猜错、doctor 缺 SHELL/EXSEC/EXCEL_COM 探针、首屏入口两条都跑不通）＋P3（lint 索引差一） | 0.1.10 | 已结案 |
| 7 | `doc-work v0.1.9 修复复测报告_2026-12-15.docx` | 0.1.9 | 残留 **R1**（代码段排除仍只靠内容判据：汉字≥6 的终端行被误计缺级标题）、**R2**（判红挂着「显式字号」硬闸：样式继承字号的章题整批漏检）；建议名册补多汉字代码行样本 | 0.1.10 | 已结案 |
| 8 | `dsh-plugin-doc-work-0.1.13-实测使用报告.docx`（真机逐条命令，微软+WPS 双套件） | 0.1.13 | **P1×3**（toc-from-pdf 任何输入产不出 pages.json；Kit 降级渲图被入口 EEXIST 打死＋e2 丢弃；wps-convert 命中微软侧仍打 CHANNEL=wps-com）＋**P2×3**（原生 .wps 经入口做不出且文案误导；fill 形态错假绿/裸栈；word-measure/pptx-measure 不在入口）＋**P3×6**；名册盲区两条（toc 零覆盖、kit 腿 or 条件）；WPS 适配判「可合」，进程安全单独证言 | 0.1.14 全收（P3-1 的 PAGE 域根因复算改判： fldSimple 形态而非扫描面；复算另抓出 /A(GoTo) 页码全空第四处） | 本机门全绿；**用户拍板自用副本冻结（§5 纪律四）**；push/publish 待用户凭据→（12-16 深夜已补全：两仓推验＋npm 0.1.14 线上门牌全等，见封装仓台账 v0.1.14 节） |
| 9 | `dsh-plugin-doc-work-v0.1.13-原例测试报告.docx`（Lenovo 机，附满档日志 `docwk-regress-full-26格-20261216.log`：26 格绿 0 红在第二台机器复现） | 0.1.13（技能 v0.1.12） | toc 链三处：**D1** `toc_from_pdf.py` 缺 `import os` 成功路径必抛 NameError（P1）；**D2** 页树根判据字面量不容 `/Type /Pages` 空白、非标件裸栈；**D3** 无 BOM 的 UTF-16BE hex 书签标题 latin-1 乱码；建议名册补 toc-golden | D1/D2 由 0.1.14 P1-1 收；**D3 台账未点名、物化码核对确认上轮未修→0.1.15 补修**；补格意图由 toc-from-pdf-both/measure-alias-args 兑现 | 已结案（其 26 格日志同时是第 8 份门的旁证） |
| 10 | `docwork-v0.1.14-原始证据.zip`（内嵌 `dsh-plugin-doc-work-v0.1.14-使用报告.docx`＋9 份逐字转写＋128 文件落盘产物，26726 机） | 0.1.14（技能 v0.1.13） | **F1** 渲染中间 PDF 硬编码 %TEMP%，该机安全软件拦「Office 向自身 TEMP 导 PDF」必挂（九组对照 9/9 无没反例，render 满档第 12 格断在这）；**F2** v0.1.14 新增别名带任一参即 str+list TypeError 崩；**F3** fill 未知 mode 静默降级／frag 空 old 逐位插字／para 非数值裸栈，全退 0；**F4** toc-patch 全 miss 落盘退 0；**F5** 超时不透出子进程 T_*；**F6** setup 425MB 共享解释器副作用零提示 | 0.1.15 六条全落行为层：名册新三格（`fill-bad-mode`/`toc-patch-missing`/`measure-alias-args`）＋thesis-e2e 补 `EXPORT_TMP=`＋pitfalls §18；F1 判本机环境、插件侧改落点绕开；F5 进程内探针验透出；F6 报影响面＋隔离路线；sweep/selftest 归属四判 | 已结案（终树 33/33 绿） |
| 11 | `v0.1.14-卸载清场实测.docx`（知微，DSH 0.3.0-rc.3 desktop） | 0.1.14 | **P1**「卸载自动清场」宣称不成立：remove_bundle 与停用两路径都不回调 apply 返回的析构，三处残留、时间戳停在安装时刻为铁证；`uninstallSweep` 直调验证逻辑本身正确。附带 **P3**：materialize 只比 srcHash 不校验归属，带他人戳目录被静默接管，「戳不认主保留」分支实际不可达 | 0.1.15：README 撤回宣称改两步手动（卸载→`docwk.py sweep --yes`）；新增 sweep（缺省 dry-run、只删戳认主、selftest 四判定）；materialize 戳归属不符一律 conflict；析构注册保留作前向兼容 | 已结案（随包 0.1.15 已推；npm 待发） |

> 第 9 份与第 8 份同评 0.1.13 而互不覆盖：第 8 份扫 toc／Kit／wps-convert／fill 四域，第 9 份把 toc 一条链挖到三处细节（D2/D3 比第 8 份「任何输入产不出 pages.json」更细），其满档 26 格日志同时是发布门的跨机旁证。第 11 份「析构不被回调」依本机 bundle 复核后按盘上现象采信：cordis 层 `typeof effect === "function" → runner.collect` 契约属实（asar `lib/types/fiber.js` 核读），断的是 DSH 0.3.0-rc.3 市场停用/卸载链——所以修法是「宣称撤回＋显式 sweep」而不是删注册，宿主接通该链即自动兑现。第 6 份与第 5 份同评 0.1.7 但互不覆盖：第 5 份盯重解路径，第 6 份盯装机通道——0.1.8 只收了前者，0.1.10 才收后者。两份的每条指控都经本机 grep/实测复核后才动码（第 6 份 P1-1/P1-2/P1-3、P2-2/P2-3、P3 在 0.1.9 码上逐条验证「确未修」才列改）。

### 第 5 份的本机独立复算（2026-12-15，工作区造裸 venv 实跑）

- **N1 成立**：同一份 FAIL 样本，齐库解释器直跑 `rc=1`；裸解释器经重解打印 `---- FAIL 合计 1` 却 `rc=0`。另一次名册格明明 RED，末行 `rc` 仍是 0。
- **N2 成立**：`check "…\有 空格 样本.docx"` 经重解报 `找不到文件: D:\…\有`，且 `rc=0`；同路径齐库直跑正常判出 1 条 FAIL。
- **N3 机制成立，但报告的修法收不住它**：`os.execv` 前写进 `os.environ` 的标记，实测被子进程与孙进程同时继承（探针 `MID_SEES_MARK=1`／`GRAND_SEES_MARK=1`）；`docwk.py:113` 见标记即 return，`run_capture` 又用 `dict(os.environ)` 造子进程环境。**报告建议的 `subprocess.call(env=env)` 只修 N1/N2**——重解出的子进程自身 `os.environ` 仍带标记，名册执行器照样把它传给孙进程，`entry-interpreter` 格从裸解释器起跑仍红。要真收口，标记不能落进"会被 `dict(os.environ)` 继承"的位置（改由重解出的子进程自己 set，或名册步骤显式清除）。
- **N4 成立**：两份唯一变量是显式字号——`fp_a`（Consolas＋底纹＋9pt）判 `FAIL 标题缺 outlineLvl 实得 1`，`fp_b`（不写字号）判 `PASS`。根因指认准确：`collect_spec.py:387` 的 `used` 不含代码段，`is_code()`（37-50）与 `body.code_paras` 都没接进 432-434 的判据。
- **N5 成立，且错在两处文档**：`SKILL.md:24` 写"此时不重解"、`references/environment.md:8` 写"设了 `DOC_WORK_PYTHON` 或 `DOC_WORK_LIBS` 不再重解"，而代码只在 `DOC_WORK_REEXEC`／`DOC_WORK_LIBS` 时跳过，压根没判 `DOC_WORK_PYTHON`。实测设了它仍先打 `[PY]` 重解（行为无害，措辞不符）。
- **报告没抓到的一条**（本机复算时撞到）：从裸解释器跑 `regress --full --cell entry-interpreter` 报 `步骤2 rc=106　No pyvenv.cfg file`——同格两种红因。`_venv_python` 只判 `python.exe` 存在，不判 venv 是否可用，半成品 venv 会被当替身复用。属附带缺陷。
- 报告"七条已修"的判定我也抽查过：`is_heading` 正则、`normalize --check` 只读退 1、`style_only` 接线、名册 18 格均对得上，无夸大。

## 5. 收口判据：什么改、什么不改（停手线）

| 类别 | 动作 | 本轮实例 |
|---|---|---|
| 判据不咬人／红了报绿／文档承诺与实现不符 | **改，无例外** | N1、N2、N3、N5 |
| 判据变严导致的误伤（方向安全） | 排除逻辑补一处＋pitfalls 一行，不新增格 | N4 |
| 建议新增名册格／新增能力／扩样本形态 | **默认不收**，过 SKILL §4 四条件再谈 | 报告建议的 `entry-exitcode`／`entry-nested` |
| 测试方自己的操作造成的红 | 在本档案划为假红，不改代码 | 第 4 轮的 `pycache-hygiene`；第 5 轮 rc=106 的裸 venv |
| 要求削弱 §2 任一基线 | 拒收 | — |

- 纪律一：**修复不许新开可控面**。反例我自己当天就交了一个：v0.1.8 为治 N1/N2 把裸 venv 落点交给 `tempfile.gettempdir()`，而它在临时变量被剥的进程里兜底返回**当前目录**——0.1.9 才收干净。写落点／路径类修复时，兜底分支必须显式列全，不能依赖标准库的默认猜测。本轮两条 P1 全部来自上一轮为修"两入口解释器口径不一致"而新增的 execv 重解路径。同类需求优先考虑"删复杂度"（改 SKILL 的入口指引、或让启动器成为唯一入口），而不是在入口里再造一次进程替换。
- 纪律二：外部报告的修法**必须本机复核再落**，不照单改——第 5 份的一次性修法对 N3 就是收不住的。
- 纪律三：版本收口后停止接新格，名册只保留能咬住真实翻车形态的格子。
- 纪律四（2026-12-16 用户拍板，长期）：**自用副本冻结，永不随发布同步**。修插件的动因是反馈者报问题→改完发 npm 给用户；自用那一套（`_dsh\skills\doc-work`＋`_dsh\scripts\doc-work`）已契合本人用法且不碰 WPS——任何版本、任何理由都不得改动它，旧 runbook 第④步作废；唯一例外是用户主动开口要求同步。本轮曾按旧规矩先行同步，已全量回滚并复验（lint --private 0/0、`regress --quick --private` 15/15），回滚源 `备份\doc-work-自用隔离前-20261216-124740`。

## 6. 资产落位

- 技能仓（真源，2026-12-17 随归档迁自 `_开发中`）：`我开发的插件\已归档\doc-work\`，现行 tag `v0.1.14`＝`b20b927`（12-17 推 main＋tag 并 ls-remote 直验——fetch 面镜像 ghfast 域名解析坏，直验须显式 `git ls-remote ssh://git@ssh.github.com:443/…`，别拿 origin 的 fetch URL；此前 `v0.1.13`＝`cb2885f`、`v0.1.12`＝`d579bd6` 线见本档案 §3／§8／§10）
- 封装仓：本目录，HEAD 随档案收口提交前进（origin push URL 同改 ssh.github.com:443，main 已直验；0.1.15 收口＝`9e84c9d`＋tag `v0.1.15` 已推）；**发版前须把本档案提交进仓**——`pnpm publish` 的 git-checks 把未跟踪文件也算 unclean；`payload\doc-work\` 由 `git archive <tag>` 解包→删 `tools/`→逐文件 hash 对账生成（0.1.7：67 文件／902,594B，67/67 全等，零 .pyc，6 个 ps1 全带 BOM）。
- npm 现行版：**0.1.15**（12-17 16:3x 已发验讫：publish rc=0（whoami＝12lai12）；线上门牌经 **npmmirror 反证闭环**——`latest=0.1.15`、版本行 shasum `97c9866be6aa…` 与本地 tarball sha1 全等、time 08:33:38Z 即受理当刻、镜像制品 HEAD 200＋645,737B 同字节，本轮**未卡 staged**；镜像已自动跟上无需 PUT sync。npmjs **直连补验留后**：验证时点 `registry.npmjs.org` 整域超时（npmmirror/github 俱通，域级连通问题非配置），域恢复后按封装仓台账「直连补验」一条判据核对即可，不改已发事实。临时 userconfig 已删并核验；**令牌待用户撤销**（曾明文进会话）。上游 tag `v0.1.14`＝`b20b927`、封装 tag `v0.1.15`＝`f184c7e`（档案收口提交后 `-f` 自 `9e84c9d` 校准，含本档案与台账；tarball 不含档案，pack 口径不受影响）双仓已推并 ssh 直连 ls-remote 四指全等。上一版 0.1.14：已发验讫（`latest=0.1.14`、shasum `f837a709b430…` 全等、HEAD 200，详见台账 v0.1.14 节与其收口提交 40259fa）。（旧行照抄保留）0.1.13 时点：（tarball 586,613B（tarball 586,613B，sha1＝`082e7ee60aa66aa4d94f8e33d2d71253e6057bc2` 与线上 `dist.shasum` 全等；payload 69／1,017,279B；上游 tag `v0.1.12`＝`d579bd6`。npmmirror 已同步到 0.1.13。**发布插曲见 §9 第一条**：pnpm 报 ✅ 但版本先进 staged、线上 404，约十分钟后放行）
- 名册与样本：`scripts/regress_manifest.json` **33 格**（0.1.15 起；`fixtures/` 18 件随包；新三格全钉第 10 份真实翻车：`fill-bad-mode`／`toc-patch-missing`／`measure-alias-args`）；旧账：**30 格**（0.1.14 起含 toc-from-pdf-both/render-kit-forced/wps-channel-label/fill-bad-shape 四盲区格；样本 13 件）、**26 格**（0.1.10 起含 doctor-identity/probe-hygiene；0.1.13 起含 6 格 WPS：`wps-cli-convert`／`wps-native-roundtrip`／`wps-render-channel`／`wps-word-measure`／`wps-excel-recalc`／`wps-pptx-measure`）、`fixtures/` 11 件随包
- 自用副本：`_dsh\skills\doc-work\`（文档层，根下 `scripts`＝Junction→`_dsh\scripts\doc-work\` 脚本实体），**2026-12-16 起冻结在 0.1.10 线，永不随发布同步（§5 纪律四，取代旧「2026-12-15 晚起随上游 tag 单向同步」口径）**；历史口径存档：（旧「发布版为唯一真源」已废止，见本档案 §10「真源方向反转」条）。
- 备份：`_dsh\备份\`，按血统线留最近 2 代（`_dsh\scripts\workspace\backup-prune.mjs`，先 dry-run）；整目录快照不被血统线认，需手工处理。
- 外部评测原件：`文档\插件评测\`——第 1～5 份原名保留；2026-12-17 归入第 9 份 `dsh-plugin-doc-work-v0.1.13-原例测试报告.docx`、第 10 份 `docwork-v0.1.14-原始证据.zip`（128 文件）与其满档日志 `docwk-regress-full-26格-20261216.log`、第 11 份 `v0.1.14-卸载清场实测.docx`（下载目录 `D:\新文件下载\` 留有同内容原件）。第 6～8 份原件在装机方侧（26726/Lenovo 机），本机仅有转述记录，见 §4 对应行。
- 发版 runbook：本档案 §10「doc-work 发新版只需三步」（2026-12-16 自手册迁入）。

## 7. 0.1.8 待办（照 §5 收口，一次改完）

- [x] **N1＋N2＋N3 一处收口**（12-15 已修）：`docwk.py:140-142` 的 `os.execv` 换显式子进程——argv 交给 `subprocess`、退码原样接回；防环标记不得落进会被 `dict(os.environ)` 继承的位置（见 §4 复算第三条）。改后判据：`regress --full --cell entry-interpreter` **从裸解释器起跑必须绿**——这一条自带 N3 探针，不另开格。
- [x] **N5**（12-15 已改两处措辞，行为不动）：`SKILL.md:24` 与 `references/environment.md:8` 两句改口径（写成"设了它，重解只会走向它"），行为不动。
- [x] **N4**（12-15 已并入 `used`；**不写 pitfalls**——§禁区明令「记一条坑代替修一次 bug」禁止，修完不留文字）：`collect_spec.py` 把代码段号并入 `used`（一处改动），pitfalls 记一行"代码段带显式字号是 `outline_missing` 的主要误伤面"。
- [x] **附带两条本机踩到的**（12-15 已修：`_venv_python` 复用前验 `pyvenv.cfg`＋真起一次，落点改系统临时目录按技能目录取键）：`_venv_python` 补 venv 可用性校验（不只看 exe 存在，治 `rc=106 No pyvenv.cfg file`）；裸 venv 落点从 `SKILL_DIR/_tmp` 改到 `DOC_WORK_TMP`／系统临时目录，避免插件整目录替换时把在用的 venv 拆掉。
- [x] **别漏已在别处记过的一条**：Word COM 起进程本机实测挂 2166.8 秒才返回，`_has_word_com` 只等 90 秒即判缺能力，名册因此把 `thesis-e2e` 报成「缺能力 word」的假 SKIP——修法＝把探测超时与探测失败在文案/退码上分开。详见 `PUBLISH-DELIVERY.md` 的 0.1.8 段与 `文档\写入闸所管\环境说明.md` 那条铁证。**（已修 2026-12-17：仅落自用线 `docwk.py` 三态探测，发布线 0.1.15 归档不回灌——见 §12 增强条）**
- [x] **不做**（已按此执行）：报告建议新增的 `entry-exitcode`／`entry-nested` 两格（N1/N2 的退码断言并入第一条的复算步骤即可）。
- [x] 已发版并端到端验讫：tag `v0.1.8`→`4e62f56` 已推并 `ls-remote` 直验；payload 67／910,777B 全等；包 541,082B publish rc=0（publishTime 11:28:05Z）。线上复查 **`latest=0.1.8`**、版本行 `shasum=061b19d4f1fd…`＝本地 tarball sha1 **全等**、**tarball HEAD 200**（发布后约 5 分钟放开，与 0.1.6／0.1.7 同型滞后）。

## 12. 停开发收口（2026-12-17 用户拍板）

- 决定：dsh-plugin-doc-work 停止开发、项目整体归档；本档案自此只作查账用，§3／§4 不再随新评测更新，重开另起新账。
- 新落位：技能真源仓 `我开发的插件\已归档\doc-work\`（HEAD `b20b927`＝tag `v0.1.14`）、封装仓 `我开发的插件\已归档\dsh-plugin-doc-work\`（本目录，0.1.1–0.1.15 tarball 随仓留档）；花名册 `我开发的插件\已归档\doc-work-已归档插件.md`；本档案同日更名 `doc-work-项目档案.md`（git mv）。
- 线上与消费面：GitHub 两仓不设 archived（用户拍板不动线上）；npm `latest=0.1.15` 与市场条目留线；DSH profile 从未登记本包（无联接、无 bundle 行），零清场。
- 不受归档影响：自用副本 `_dsh\skills\doc-work`＋`_dsh\scripts\doc-work` 照 §5 纪律四冻结在 0.1.10 线、日常照用；三份闸管文档的旧路径指针已同日随搬改线。
- 未结尾巴（归档不销账）：
  - [ ] npmjs 直连补验——12-17 验证时点整域超时（npmmirror 反证已闭环），判据见封装仓台账「直连补验」条
  - [ ] npm 细粒度令牌由用户在网页侧撤销（0.1.15 发布所用那枚；曾明文进会话）
  - [ ] 市场文案 PR：两处「26 格」→33 格、旧「自动清场」宣称撤回（MARKET-COPY 已改，目录条目未生效）
  - [ ] 纯 WPS 机跑 `docwk.py doctor`，看 `OFFICE`／`WORD_COM` 是否报 `ok wps`（§9 遗留）
- 自用副本本机实测收口（2026-12-17 晚，用户令「实测自用整套是否适配本机；不用 WPS，适配可不搞」）：**盘上取证＝用户担心的「跟发布同步过」未发生**——12-16 回滚是干净的，名册 21 格零 WPS 格、脚本树无 `office_suite.ps1`／`wps_convert_com.ps1`、文档面仅 environment.md 一句 WPS ProgID 鉴别提示＋pitfalls 一处拿 WPS 预览当第三方例子的行文，均非适配代码，无需剥离。三门实测：`doctor` 六行齐（TREE=plain｜STAMP=none｜格=21，WORD/EXCEL/PPT COM ok 16.0、KIT ok、SOFFICE missing＝本机未装 LibreOffice 属已知降级、PYLIBS 上溯命中 `工具\doc-pylibs`、PS7 子脚本 Bypass 自带）；`lint --private` FAIL 0／WARN 0（ps1 6/6 带 BOM、零 .pyc）；`selftest` FAIL 0；`regress --full --private --strict` **21/21 绿 0 跳过**（含 `local-thesis-e2e` 真实论文四连与 `entry-interpreter` 裸解释器 24s）。结论：**自用这一套与本机完全适配，且本就是无 WPS 的纯净 0.1.10 线**——「不用 WPS 就不搞适配」这条对自用侧天然成立，无行动项。
- 自用线增强（2026-12-17 深夜，用户令「专配本机」）：
  - **COM 探测三态**：`docwk.py` `_com_state` 把 ok／no／slow 分家——超时或没拿到判词一律 `slow`，doctor 单行、名册 SKIP 文案改「探测未定（连续超时≠没装）」，`thesis-e2e` 类假「缺能力 word」SKIP 从根上不再出现；顺带修 `_cap_retry` 别名作废漏洞（旧码 `word_com` 重试不作废 `word` 缓存，三次机会空转），新增 `_CAP_ALIAS`。
  - **字体缺席出声**：`collect_spec._font_check` 把 `w:rFonts` 四格＋主题直配三格比对注册表（本机显示名走 SimHei/FangSong 英文写法，对照表中英双建），`check` 多一行 `WARN 字体缺席(本机)｜FONTS_MISSING=…`——不判红不改退码，SCANNED 行尾追加 `字体缺席=`。真论文首咬：`Courier` 本机确实没有；黑体/仿宋/宋体/楷体四族实测都在（环境说明缺的是 GB2312 变体，非这四族）。
  - lint 判据 5b 同步收紧：子命令只扫 `ROUTES` 块，探测表字典键不再误咬。门数据：`lint --private` 0/0、`selftest` FAIL 0、`regress --full --private --strict` **21/21 绿 0 跳过**（补丁中途两红＝改码逗号笔误，修后复跑全绿，非判据问题）。**发布线（已归档 0.1.15）不回灌**——自用线自此＝0.1.10 线＋本两条增强，分叉有意为之。
- 重开判据：新报告先按 §5 停手线分类，判「值得重开」才把整仓复制回 `_开发中` 动码——归档目录内禁改。

---

**变更记录**：2026-12-15 建档（第 5 份外部评测复算之后，含 §4 的本机独立复算差异与 §5 停手线）；2026-12-16 补 §9（0.1.13 WPS 适配发布勾＋四条待办）并同步 §3 版本流水／§6 资产落位对应行；2026-12-16 晚清洗：《更新维护手册》待办 35 行与《环境说明》速查表 2 行、九节 5 条逐字迁入 §10，源文档只留单行指针。同轮物理整理：`_开发中` 散落的第二份 0.1.8.tgz（sha1 前 12＝56bd5a90f0dd，非发布件）移入封装仓改可指名题 `dsh-plugin-doc-work-0.1.8-散落复建-56bd5a90f0dd.tgz`；`wps适配调研-20261216` 加项目前缀；三份闸管文档整体移入 `文档写入闸所管`，本档案内引用随动。；2026-12-17 收第 9/10/11 三份：§3 加 0.1.15 行与门数据、§4 台账三行与关系注、§6 技能仓/npm/名册/评测原件四行升号、新 §11 发布勾（发布盲区同构复发写进纪律回写）。；2026-12-17 深夜停开发归档：页眉与 §6 路径随动（`_开发中`→`已归档`），新增 §12 收口与未结四条。
## 8. 0.1.10 发布勾（2026-12-15）
 
- [x] 十条修复全部落行为层；两道新判据（codefmt / outline_inherited）过 §4 准入——判据并进 chapter-outline/pptx-com-rows 既格，未另开靶面。
- [x] 门数据：lint 0/0、selftest FAIL 0、regress --full --strict 20/20、quick 15/15；make_fixtures 35 项全 PASS。
- [x] 上游 tag `v0.1.10`＝`98613f4`（本地）；payload 重建与 tgz 解包双对账。
- [x] `git push origin main v0.1.10`——凭据失效＋github.com 域断双重受阻后，12-15 深夜改走 SSH-over-443 推成（c8aef38..98613f4＋新 tag），`ls-remote` 直验双指 98613f4；通道与密钥详见 `文档\写入闸所管\环境说明.md` 第九节。
- [x] npm publish 0.1.10 ＋ 线上端到端验讫：`latest=0.1.10`、`shasum=a575f0e94e12…` 与本地全等、tarball HEAD 200（12-15 深夜，见 `PUBLISH-DELIVERY.md` v0.1.10 节）。
- [x] 自用副本已按「真源反转」新向同步：脚本 28＋文档 28 覆盖、名册按格合并保 `local-thesis-e2e`＝**21 格**；自用侧 `lint --private` 0/0、`regress --quick --private` 15/15、`doctor` 读作 `TREE=plain`。备份 `\_dsh\备份\doc-work-自用同步前-20261215-232124\`。

## 9. 0.1.13 发布勾（2026-12-16，WPS 适配）

- [x] 先借鉴再动手（用户纠偏一次）：市场缓存筛出 15 条 WPS 相关条目，精读 dsh-office（★44／月下载 11245）、docx-lab-plugin、dsh-plugin-dxpdf、swee-work、connector-suite、lc2panda/wps-skills 与外部 TTNAN/wps-agent-skills、jjchen17/wps-cli；三份调研留档 `文档\插件评测\doc-work-wps适配调研-20261216\`。**两处因此改判**：社区「ProgID→CLSID→LocalServer32→exe 整链为健康线」在本机是假阳性（四视图查不到 LocalServer32 而三件套都能激活）；社区「演示必须亮窗跑」可修正为 `WindowState=2` 静默（实测开文档零可见窗口）。另裁定「WPS 12.x 不再注册 K 前缀 ProgID」为误判（被其自家 Issue 证据反驳）。
- [x] 判族依据钉死为 **CLSID 全长**：`app.Name` 在 WPS 上是仿冒的（KWPS→`Microsoft Word`、KET→`Microsoft Excel`、KWPP→`Microsoft PowerPoint`），`app.Build` 表格侧只给裸号（Excel=20625／KET=30321），两者都不可用；Word=`{000209ff-0000-0000-…}` 与 KWPS=`{000209ff-0000-4b30-…}` 前缀相同，比前缀必漏。KET=`{45540001-5750-5300-4b49-4e47534f4655}`、KWPP=`{44720441-94bf-4940-926d-4f38fecf2a48}`。
- [x] 行为层八条修复全部落地（§3 表 0.1.13 行），名册 20→26 格且**新格首跑即全绿**；`_reap_word_pids` 那个元组缺陷查明——自 v0.1.10 承诺的「超时按 PID 精确收尾」此前从未生效过。
- [x] 门禁：`skill_lint` 0/0、`regress --full --strict` 26/26、`selftest` FAIL 0、`.ps1` 8/8 带 BOM＋5.1 解析零错误，**全部在发布副本 payload 内复跑一遍**（跑完 69 文件未脏）。
- [x] 上游 `d579bd6`＋tag `v0.1.12` 已推；封装仓 `f2c3281`＋tag `v0.1.13` 已推（ssh-over-443）；`check-version.mjs` 三方同号 PASS；`check-all.mjs` 156 通过／0 失败。
- [x] npm **0.1.13** 已发并线上验讫：`latest=0.1.13`、`dist.shasum=082e7ee60aa6…` 与本地 sha1 全等、`repository` 指回收录仓；npmmirror PUT sync 后已显示 0.1.13。**教训已进 `文档\写入闸所管\插件开发.md`**：pnpm 回「✅ Published」时版本可能还在 staged（线上 404、重发得 E409、tarball 端点却已 200），判成败只看 packument＋shasum。
- [x] 凭据：临时 userconfig `%TEMP%\dsh-npm-auth-0113.ini` 用后删除并核验不存在（本轮共清两次）。
- [x] 介绍重写（用户二次纠偏）：旧首屏只写「套模板／转换／批量改／核验」且断言「仅 Windows ＋ 已装 Microsoft Office 成立」——后者已被本版推翻。新首屏改五条差异化＋市场短描述中英各一条，见 `MARKET-COPY.md`。
- [ ] **市场条目文案未生效**：短描述在目录仓，需提 PR；仓库文件改了不等于市场显示。
- [ ] **市场 npm 映射待复查**：本机缓存条目仍 `npm: null`、install 走 `github:…`。原因不是包写错，是日探 03:45 UTC 早于 0.1.11/0.1.12 发布时刻。下一次 02:23 UTC 后复核该字段是否非 null。
- [ ] **纯 WPS 机器复核**：`Word.Application` 是否被 WPS 顶替，两套都装的机器验不出（CLSID 兜底已覆盖两种情形）。找一台纯 WPS 跑 `docwk.py doctor`，看 `OFFICE` 行与 `WORD_COM` 是否报 `ok wps`。
- ~~**自用副本未同步**~~ **（已裁定不做，2026-12-16 用户拍板）**：自用那一套已契合本人用法、且不使用 WPS——**冻结在 0.1.10 线，永不随发布同步**（§5 纪律四）。0.1.14 轮曾按旧 runbook 先行同步过，已全量回滚：脚本层 28 件还原、名册回到 21 格含 `local-thesis-e2e`、fixtures/SKILL/references/templates 对照回滚源核验一致，私门 `lint --private` 0/0、`regress --quick --private` 15/15 绿。
- [ ] 复杂中文文档上 Word 与 WPS 的分页一致性：三个简单样本逐项相同，不足外推（已列 `references/environment.md` 待验证段）。

---

## 10. 发版流水与工程账收编（2026-12-16 自三份闸管文档迁入）

> 收编说明：以下逐字取自《更新维护手册》待办（原 97–131 行，共 35 行）与《环境说明》速查表（原 53–54 行）及「Git 与 GitHub 发布」（原 250–254 行），迁移未改写；条目里的"待办""手册""环境说明"等引语均指收编前的旧位置。同主题多条以日期最新者为准，真源方向最终以 12-15 晚"真源方向反转"条为口径。可跨项目复用的通用事实（镜像重写、SSH-over-443 通道、CUA 浏览器边界、npm 发布四道坎、force-push 后旧 SHA 窗口等）仍留《环境说明》，不入本档。

### 10.1 自《更新维护手册》「待办 / 存疑」

- ~~**（2026-12-14 存疑·待用户拍板）doc-work 两份并行还没回链**~~ **（已落地 2026-12-14 25:30：发布版为唯一真源，〔2026-12-15 晚用户拍板**反转**：真源改上游 git 仓，本条作废，见下方「真源方向反转」条〕自用副本脚本层覆盖同步＋fixtures 联接＋名册加本机专属格；远端另压成单提交 `fb0a5c7`/tag `v0.1.2`）**：发布版已升到 **v0.1.1**（GitHub tag 同名，提交 e493375；修外部部署实测记录复核后的六处）；本机自用版 `_dsh\skills\doc-work\`＋`_dsh\scripts\doc-work\` 仍是分叉旧版，本轮改动没落进去。两个选项：① 通用经验手动两边同步（现状，靠人记）；② 自用版改成指向发布仓库的目录包＋一份本机 overlay 专放个人路径口径（要动 `_dsh\skills` 与 `customSkillDirs` 挂载）。
  - 现状: 两侧全门齐绿——自用 `regress --full --strict` 9/9、`skill_lint --private` FAIL 0（1 WARN 是个案词降级，属预期）；发布侧 `regress --full --strict` 8/8、`skill_lint` FAIL 0/WARN 0。check-all 的 I 段随之改为显式指自用副本并带 `--private`（否则拿不到 SKILL.md 直接判红）。
  - 理由: 12-14 那次外部部署踩的三类坑（`.ps1` 缺 BOM、依赖名新旧混写、`-o` 不建目录）全在发布版修掉并加了守门判据，自用版一条都没吃到——不同步下次在本机改版又会照旧版漂一遍，且 `check-all` 只哨 `_dsh\skills\` 挂载不比对两份内容差异。
- **（2026-12-15 已落地）doc-work v0.1.4 发布**：按第二份外部验收日志修两个 P1（xlsx-recalc 相对落盘、缓存时效探针失效）、解释器链改捆绑优先、`setup` 一键收编入仓、依赖拆核心/扩展两档、名册＋两格；发布侧 lint 0/0、`regress --full --strict` 10/10，自用侧 lint FAIL 0（1 WARN＝本地口径，预期）、7 脚本覆盖同步 hash 全等、名册按格合并保 `local-thesis-e2e`；GitHub `main`＝tag＝`7d18f5b`。npm `dsh-plugin-doc-work@0.1.1` 同日已发布并过 staged 审查放行（14:13:54，npmmirror 已同步；目录条目已删 tarball 行走 npm 默认，目录仓提交 `2f13b77f`）——市场上架仍待目录 PR #23113 年龄门今晚转绿后由维护者合并。
  - 理由: 版本号与门牌数字是下轮验收对账的基准；npm 悬置状态在磁盘上不可见，不记就会「我发了吗」重查一遍。
- **（2026-12-15 已落地）doc-work v0.1.5＋v0.1.6 与封装同号**：技能侧修外部报告问题 3/4/5——字节码污染根治时查出**主犯是本技能自己的 lint**（判据 3c 的 `py_compile.compile()` 无视 `PYTHONDONTWRITEBYTECODE`，跑一次 lint 在 `scripts/__pycache__` 落 22 个 .pyc），改内存编译 `compile(src,f,'exec')`；`docwk.ps1`/`docwk.py` 双置禁用位并写 `os.environ` 让子进程继承；退三文案改指 `docwk.py setup`；README 首段显著标注 Office COM 依赖面。新增守门：lint 判据 10「字节码卫生」＋名册 `pycache-hygiene` 格（执行器加 `pyliteral` 步型与 `no_pycache` 断言），两处都做过咬合测试（撤守卫即 RED）。v0.1.6 另修 `cmd_lint` 吞参数（自用侧「文档/脚本分两处」布局跑不了 lint）。**封装侧从此同号**：包版本＝`docWork.version`＝payload CHANGELOG 首版，由 `scripts/check-version.mjs` 在 prepack 断言（含 payload 文件数/字节数对账），不再出现「包 0.1.1／payload 0.1.4」双轨。
  - 理由: 「静默假绿」类问题只有落成名册格才不回潮，指哪修哪下次一定重犯；同号是外部验收据以判特性基线的前提，双轨号已被误读成版本不一致（报告问题 1）。
- ~~**（2026-12-15 待复测）第二台机器验 v0.1.4**~~ **（已结案 2026-12-15：第三份外部评测报告即该复测，综合 4/5 推荐安装）**：四条判据逐条给回正面证词——`doctor` 的 `PY=` 命中宿主捆绑、`setup --core` 一次补齐退 0、`regress --full` 七绿三诚实 SKIP（含 `recalc-relative-out`/`recalc-cached-probe` 两格转绿，证实两个 P1 已修并固化）、`check` 首轮真咬出表宽溢出 8,731>8,640 twips 一处 FAIL。评测人另开 5 条：版本口径（P2）、未上架（P2，见下条）、`__pycache__` 污染物化副本（P3）、退三文案指文档不指命令（P3）、Windows+Office 依赖面标注（P4）。
  - **（2026-12-15 已发布·制品已放开）npm 0.1.6**：`pnpm publish` 回 `✅ Published`（rc=0），`registry.npmjs.org/dsh-plugin-doc-work/0.1.6` 文档已带 shasum＝**受理成功**；但 tarball 发布当刻仍 404（HEAD/GET 同）＝**元数据与制品分两步放开，约 10 分钟后已通**——线上包实测 364,701B、sha1 `5366868f…` 与 registry 记的 shasum 全等、payload 61 文件／687,587B、零 .pyc。npmmirror 的 tarball 已可下载，文档 `dist-tags` 仍显 0.1.1（两次 `PUT /-/package/.../syncs` 任务 success 而缓存滞后；国内市场按文档取版，需再等）。包内容已自证：364,701B／65 项／零 .pyc，payload＝doc-work v0.1.6（`886848f`）61 文件／687,587B 对账 61/61 全等。**复查判据一条**：`Invoke-WebRequest 'https://registry.npmjs.org/dsh-plugin-doc-work/-/dsh-plugin-doc-work-0.1.6.tgz' -Method Head` 回 200 即全通（12-15 已实测放开，可回链评测人；npmmirror 文档仍需等同步）。目录 PR #23113 实测仍 `open / merged=false`，年龄门约 15:22Z 转绿——不发 npm 则合并后市场装的仍是 0.1.1，故发布是上架前置。
  - 理由: 「已受理」与「可安装」是两种状态，API 文档有版本但 tarball 404 极易被读成发布失败而重发同版本（npm 会直接拒）；这条把判据固定在一条 HEAD 上，省掉下轮整轮重查。
- **（2026-12-15 已发布·tarball 待放开）npm 0.1.7＝doc-work v0.1.7（tag 指 `e8d9f72`）**：第四轮外部评测四条 P1 全改到行为层（章式标题判据永不匹配、`normalize` 的「修」经入口不可达、PPT 溢出/越界被诊断行吞掉、主入口与启动器解释器不一致）＋三条 P2/P3，名册 11→**18 格**（六格反形态样本＋usage 契约格）。payload 67 文件／902,594B 与 tag **67/67 hash 全等**、零 .pyc、6 ps1 全带 BOM；包 `dsh-plugin-doc-work-0.1.7.tgz` 539,946B。
  - 线上门牌：17:45 复查 `latest=0.1.7`，版本行 `shasum=60e9a565ff9e2fca…` 与本地 tarball 的 sha1 前 12（`60e9a565ff9e`）**全等**——制品同一性不必等下载放开即可判；tarball HEAD 仍 404（同上一轮的分两步放开，判「装得上」只认 HEAD 200）。
  - **本轮新增的两条发版坎**：① pnpm 默认 registry 是 npmmirror → 不带 `--registry` 或 `publishConfig`，`whoami` 直接 `ERR_PNPM_WHOAMI_UNAUTHORIZED`（已把 `publishConfig` 写进包，永久解决）；② `publish` 的 git-checks 把**未跟踪文件**也算 unclean（`.npmrc`/`node_modules`/`pnpm-lock.yaml`）→ 补 `.gitignore` 才发得出去，且 `.npmrc` 本就不该入库。
  - 门数据诚实记法：满档 18 格一轮内 17 绿，`pycache-hygiene` 因**测试方自己**裸 `python -c` 导入 `docwk` 落下一个 .pyc 判红，清场后单格复绿——与第三轮评测人撞到的假红同因，别记成技能产物。
  - ~~待办：**GitHub 未推上**（17:39-17:41 `github.com:443` 与镜像 `ghfast.top:443` 同时连不上，非配置问题：`insteadOf` 已按 runbook 撤后还原并验证在位）。网络回后：撤 mirror → 两仓 `git push origin main` ＋技能仓 `git push origin v0.1.7` → 还原 mirror。~~ **（已推：两仓 `refs/remotes/origin/main` 现分别等于 `e8d9f72`／`053dbf8`，即 18:35 之后 push 成功并回写了指针；`v0.1.7` tag 的远端只有提交信息作证据，网络回后 `git ls-remote --tags` 直验一次）**
  - 理由: 这四类事实（线上门牌、两条新坎、假红归因、未推动作）都只存在于本次实测，不记下一轮就要重查或重踩；且 tarball 放开与 GitHub 推送是两件待办，漏记会误判为已完成。
  - 理由: 本轮修复的三条卖点（捆绑优先/一键补/样本随包）都只在发布机自证过，外部复测前不算闭环。
- **（2026-12-15 新增·真源指针）doc-work 插件档案已建档**：`我开发的插件\_开发中\dsh-plugin-doc-work\项目档案.md`——七条设计基线（§2 坚定不移不许动）＋8 版 35 条修复流水（§3）＋五份外部评测台账含本机独立复算差异（§4）＋**收口判据／停手线**（§5）＋资产落位（§6）＋0.1.8 待办（§7）。以后外部报告来了先按 §5 分类，不再逐条凭感觉决定改不改。
  - ~~[ ] 0.1.8 按档案 §7 一次收口：`execv` 换显式子进程（N1/N2/N3 同源，但防环标记不得落进会被 `dict(os.environ)` 继承的位置——报告建议的写法收不住 N3）＋N5 两句文档口径＋N4 代码段并入 `used`；附带 `_venv_python` 可用性校验与裸 venv 落点改 `DOC_WORK_TMP`；不新增名册格。~~ **（已落地 12-15 19:2x：见下条 0.1.8）**
  - 理由: 第 5 份报告的三条新缺陷全部来自上一轮为修解释器口径而新开的 execv 重解面，且其"一次性修法"经本机复算对 N3 无效——修复手段本身要设闸，外部修法必须复核再落。
- **（2026-12-15 已发布·现行版·线上验讫）npm 0.1.9＝doc-work v0.1.9（tag 指 `c8aef38`）**：`latest=0.1.9`、版本行 shasum 与本地 tarball sha1 全等、tarball HEAD 200。收 v0.1.8 自带的落点副作用——`_venv_python` 原用 `tempfile.gettempdir()`，在 `TEMP/TMP/TMPDIR` 被剥的宿主子进程里**兜底返回当前目录**，当天在本工作区根长出删不掉的 `doc-work-regress`（venv 句柄未放，`Remove-Item`／`rmdir` 全 Access denied）。现改 `_scratch_root()` 显式四级解析，任何分支不取 CWD。payload 67／913,150B、包 542,325B、sha1 前 12＝`c8c3bbcbd986`；两仓已推并 `ls-remote` 直验；门 lint 0/0、quick 13/13、`entry-interpreter` 76s 绿。**流程新教训**：别在 `payload\` 树里跑名册（会落 `_tmp/` 进包）——本次被 `check-version.mjs` 判红拦下（80 文件／1.69MB），验包要在临时目录解包做。
  - 理由: 这条落点缺陷是我修上一轮 bug 时新开的可控面，且「包内混测试垃圾」只有写成流程才不回潮；根目录那个删不掉的空壳重启后再清。
- **（2026-12-15 已发布）npm 0.1.8＝doc-work v0.1.8（tag 指 `4e62f56`）**：第五轮复测五条全收在重解那一条路径上——`os.execv`→`subprocess.call`＋`sys.exit(rc)`（N1 丢退码、N2 丢引号），防环标记只进那一个子进程且本进程 `os.environ.pop` 摘掉（N3 被子进程继承；**报告给的一次性修法收不住这条**，实测孙进程仍可见），`used` 并入代码段号（N4 误伤），SKILL:24＋environment:8 两处 `DOC_WORK_PYTHON` 措辞对齐实现（N5）；另放行「第 3 章」夹空格、`_venv_python` 复用前验活且落点改系统临时目录。名册 **不新开格**：`entry-interpreter` 三步升五步（重解的退码与引号钉成回归资产）。
  - 门数据：改前（v0.1.7 隔离副本）`regress --full --strict` **18/18 绿**；改后（工作树）**18/18 绿**；`lint` 0/0；`selftest` FAIL 0；`make_fixtures --check` 35 项 FAIL 0；**从裸 venv 起跑 `entry-interpreter` GREEN 202s**（v0.1.7 上同命令必红）。裸 venv 挪出技能目录后本格满档耗时 196s→19s。
  - 磁盘事实：payload＝`git archive v0.1.8` 删 `tools/`＝**67 文件／910,777B**，67/67 `hash-object` 全等、零 .pyc；包 `dsh-plugin-doc-work-0.1.8.tgz`＝**541,082B**、70 项、sha1 前 12＝`061b19d4f1fd`。技能仓 main＋tag `v0.1.8` 已推并 `ls-remote` 直验（推前撤全局 `insteadOf`、推后还原回读）。
  - **打包新事实（别当技能 bug）**：包内 payload＝**66 文件／910,643B**，比仓库少 `payload/doc-work/.gitignore`（134B）——0.1.1/0.1.6/0.1.7 三包各含 1 条，0.1.8 含 0 条；写进 `files` 也无效，npm 系按文件名排除 `.gitignore`。装机目录不是 git 工作树，零功能影响，故哨兵仍验仓库口径 67/910,777。
  - 自用副本已同步（脚本 27＋文档 15＋样本 12 覆盖，名册按格合并保 `local-thesis-e2e`＝**19 格**）；自用侧 `lint --private` 0/0、`regress --quick` **13/13 绿**。
  - 鉴权收口：临时 userconfig 落 `%TEMP%\dsh-npm-auth-018.ini`（工作区外、包外），publish 后已删并验证不存在；本轮令牌曾明文进会话，**待用户在 npm 侧撤销**。**线上放开已验讫（发布后约 5 分钟）**：`latest=0.1.8`、版本行 `shasum=061b19d4f1fd3e76…` 与本地 tarball sha1 全等、tarball HEAD 200——发布当刻仍 404 属常态滞后，判「装得上」只认 HEAD 200。
  - 理由: 0.1.7 的门数据与推送状态当时都记成待办，不逐条落到磁盘事实，下次复测又要重查一遍；而「包内比仓库少一件」这条只有写下来才不会被人当成 payload 对账失败。
- **（2026-12-15 定·例行升级 runbook，12-15 二次发版补两条）doc-work 发新版只需三步**：①技能仓过门（lint/regress）→ push＋tag；②封装仓重建 payload（`git archive <tag>` 解包→删 `tools/`→逐文件比 `git rev-parse <tag>:<rel>` 与 `git hash-object <文件>`，61/61 全等）→ **package.json 的 `version`、`docWork.version`、`docWork.commit`、`docWork.payload` 四处同号升版**（0.1.6 起同号是硬约定，`scripts/check-version.mjs` 断言）→ `pnpm pack`；③`pnpm publish .\dsh-plugin-doc-work-<新版>.tgz --registry=https://registry.npmjs.org --no-git-checks`。**④publish 验讫后按「真源方向反转」条把同 tag 同步到自用执行层**（2026-12-15 晚补），自用侧跑 `lint --private`＋`regress --quick --private` 收口。目录条目无版本字段，**PR 永不再动**；GitHub Release 资产可选不挡市场。已知坑四条：①发布前若存在 pnpm 设备登录凭证须先 `pnpm logout`（auth store 优先于项目 `.npmrc`，否则 403）；②发布成功≠立即可见（新包首版会 staged 数小时，npmmirror 需手动 `PUT /-/package/<pkg>/syncs` 加速）；③**粒度令牌发布当日已由用户删除，每次发版都要重建**（勾绕过2FA＋所有套餐＋读取和写入；网页侧 30 天有效期只适用于未删的令牌）；④**本机 node 不在 PATH，`prepack` 生命周期脚本必假失败**（`'node' is not recognized`→`ERR_PNPM_EXECUTOR_LIFECYCLE_SCRIPT_FAILED`）——发版流程改成：先用捆绑 node 显式跑哨兵（`& '<DSH_HOME>\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe' scripts\check-version.mjs`），再 `pnpm pack --ignore-scripts`。技能仓推送另记环境说明「Git 与 GitHub 发布」条的镜像重写口径：先 `git config --global --unset url.…insteadof` 推完还原，且轻量标签 `--follow-tags` 不推、须单独 `push origin refs/tags/<tag>`。
  - 理由: 今天发布撞的三道坎与命令序列不落成 runbook，下次发版会整轮重踩；写清哪些环节是一次性的，避免把例行升级想成今天这么重。
- **（2026-12-15 晚·用户拍板·例行）doc-work 真源方向反转：上游 git 仓是唯一真源**——`我开发的插件\_开发中\doc-work\`（以 tag 为准）单向同步到两处消费面：①封装仓 payload（runbook ②，不变）；②自用执行层 `_dsh\skills\doc-work\`（文档层）＋ `_dsh\scripts\doc-work\`（脚本实体，技能根 `scripts` 为 Junction）。**废止 12-14 定的「发布版为唯一真源」**：那条让自用侧成了发布版的影子，上游改了本机入口却吃不到（v0.1.10 当晚实测：上游十条修复在 tag 里，自用 docwk.py 却无 `PS_HEAD`——「我用的其实是插件那份」即此结构的必然）。自用侧本地资产只有三类，合并时保留：名册本机格（`local-thesis-e2e`）、environment.md「本机口径」节、SKILL.md 本机口径句；其余本地改动一律只落上游仓。每次同步后从技能根跑 `docwk.py doctor` 自证（应读 `TREE = plain` ＋ `MANIFEST … 格=21`），门＝`lint --private` ＋ `regress --quick --private`。v0.1.10 已按新向同步（21 格、两门全绿）。
- 理由: 反转防的是双向漂移——旧向「上游改→发布→回灌自用」链路多一跳且慢半拍；新向下发版与自用共用同一个 tag 检出，漂无可漂。
- **（2026-12-15 隔离→同日回位）doc-work 插件封装仓仍在原址** `我开发的插件\_开发中\dsh-plugin-doc-work`：曾整仓移到 `D:\缓存中心\插件隔离\`（当时核 payload＝67 文件／913,150B 与自述全等），按用户要求整仓 rename 复原，`_开发中` 下那枚散落的第二份 `0.1.8.tgz` 复位为原名，缓存侧空壳已删；回位复验：git 干净、HEAD `5f21bb5`、payload 仍 67／913,150B。**结论要改**：物理隔离不是防线（同名 payload 本就在盘上，移走既治不了根、又挡着你用它发版），**防线换成 `doctor` 的身份三行**——本机正主读作 `TREE = plain` ＋ `STAMP = none` ＋ `格=21`，而 payload／未升级副本是 0.1.9 旧字节、**根本不打 TREE 行**（实测 False）。判据：跑 `doctor` 头三行不齐＝跑错副本，停手，别拿它的输出当本机结论。旧版备份四棵已删，改前快照存单件 zip `doc-work-改前-侧对照-20261215-1440.zip`；工作区 glob `**/docwk.py` 现 **3 份**（自用实体／发布仓工作副本／payload）。升版注意：`doctor-identity`／`probe-hygiene` 两格已入两侧名册，payload 重建后复核 `格=20`（发布）／`格=21`（自用）。
  - 理由: 封装仓 payload 带同名同哈希的入口且 mtime 最新，agent 找脚本时它抢在最前，是"用插件那份跑本机活"的直接来源；隔离后自用侧成为唯一可解析入口。

### 10.2 自《环境说明》

（前两条原为速查表行及其理由行）
| doc-work 改写后又从实录挖出的七类卡壳（2026-12-14 复核 95 个历史会话） | **全部修在脚本层、未加坑条目**：render 图数不足谎报降级（现退 3 不降 Kit，只有退 4 才降）／封面填空线在表单类误红（check 降 WARN，论文仍由 verify_format 判红）／pdf_probe 被坏 xref 打崩（自动降级 pymupdf，打 `ENGINE=fitz(fallback)`）／toc_patch 吃畸形 pages.json 抛裸 traceback（现带形态说明退 2）／word_measure 遇合并宽表中断（列宽降级报 mixed，后续段照跑）／pwsh 把 `--pages 1,2,3` 拆成三个参数（docwk 自动拼回）／越界页号让 Kit 整批渲不出（先裁页再喂，仍退 3 不判成成功）。验证：鉴定表 check 退 0、三方协议 PDF 走通降级、selftest/lint 全绿 | 办公文档工具链 |
理由: 七条全是收口退码或通道判据级别的谎报/误红，散在 95 个会话里各栽过一轮；不记这行，下轮精简技能时会当成个案噪声把修复删回去。
- **断言**：doc-work 两份已同源，**脚本层逐字节一致**（2026-12-14 由发布仓库覆盖同步，自用版此前分叉的 11 个脚本全部更新并补上 `pdf2png.py`）。**证据**：布局仍是发布版「仓库根＝skill 根」对本机「文档与脚本分两处」的映射——`_dsh\skills\doc-work\`（SKILL.md/references/templates/真实样本）＋ `_dsh\scripts\doc-work\`（脚本），`_dsh\scripts\fixtures` 是指向 skills 侧 fixtures 的**目录联接**（docwk 的 `SKILL_DIR` 取脚本目录的上一级，不联接就整册 SKIP）；自用名册比发布版多一格 `local-thesis-e2e`（真实论文四连）并把 `ocr-golden` 指向合成扫描件 `synthetic-scan.pdf`（金标串只在合成样本上成立）。**后果**：改通用经验只改发布仓库再覆盖过来；自用侧跑门要加 `--private`（跳过发布卫生、个案词降 WARN），否则本机路径与项目名会把它判红。**补（2026-12-15 复核 v0.1.4 同步时实测）**：skills 侧 16 个文档/清单文件与任何发布 tag 树全不同哈希——它们是本地适配层而非旧版发布，「覆盖同步」只准动 `scripts` 层（本轮 7 文件逐一 hash 核等）＋名册按格合并（保 `local-thesis-e2e` 与本机 ocr-golden 口径）＋requirements 两档重写；整仓覆盖会把本地口径抹掉。
- **断言（2026-12-15 二次核·自用侧已重新分叉）**：doc-work 两套现在**盘上可指认**——自用侧有「本机口径」，发布侧没有。三条落位：① 技能根 `_dsh\skills\doc-work\scripts` 是**目录联接** → `_dsh\scripts\doc-work`（此前 SKILL.md 98 处 `scripts/docwk.py` 在自用根一条都解析不了，agent 只能 glob 全盘，实测命中顺序是两份旧版备份排第 1/2、插件 payload 排第 1 名新者——「莫名跳到插件那边」由此来）；② **`DOC_WORK_LIBS` 本机不设（曾设，2026-12-15 已撤销）**：`_pylibs()` 上溯 6 级已稳定命中 `工具\doc-pylibs`——无变量实测 `setup_probe.py` 打 `LIBSDIR=..\工具\doc-pylibs`、`PROBE PASS HAVE=6/6`、退码 0（＝预检命中、不会重下）；而设了它，`docwk.py:_ensure_interpreter()` 首行即 return＝**解释器重解被关掉**，名册 `entry-interpreter` 与 `pycache-hygiene` 两格转红（设后实测 cells=19 绿=17 红=2）——**本机已按此撤销该变量**，改后复测满绿；③ 本机口径正文进 `references/environment.md`「本机口径」节，SKILL.md 只内联一句指它。**证据**：从联接路径跑 doctor 得 `PYLIBS=工具\doc-pylibs｜逐库全 ok`、`PDFLIBS=pymupdf, pdf2docx, pypdf, rapidocr`；`lint --private` FAIL 0／WARN 0（SKILL 140 行）；`regress --full --private` cells=19 绿=19 红=0 跳过=0；分叉后自用 SKILL 19,177B vs 发布 18,895B。**后果**：`PDFLIBS` 非 `none` 即**禁止** `docwk.py setup`——setup 预检与 doctor 共用 `_pylibs()`（只认 `DOC_WORK_LIBS` → `SKILL_DIR/libs` → 脚本位置上溯 6 级），插件安装副本从 `~/.dsh\skills` 或 `profiles\...\node_modules` 跑时三级全断 → 判"缺库" → 往 user-site 重下本机已有那套（存量：6159 文件／477MB，2026-12-14 建）。**同日续做三项（已复验）**：① `_dsh\备份` 下四棵 doc-work 旧版树（内含 54KB／38KB 两份旧 `docwk.py`，正是 glob 第 1/2 名的抢答源）删除，改前快照改存单件 `_dsh\备份\doc-work-改前-侧对照-20261215-1440.zip`——判据：工作区 glob `**/docwk.py` 现为 **2 份**（自用实体＋发布仓工作副本）；② `docwk.py doctor` 增打 **`TREE`／`STAMP`／`MANIFEST`** 三行自证入口身份：`TREE` 按脚本自身路径判 `stamp(插件材料化副本)`／`node_modules(安装副本直跑)`／`git(仓库工作副本)`／`plain(普通副本)`，`STAMP` 读 `.dsh-plugin-stamp.json`（无戳＝本机自建），`MANIFEST` 打名册绝对路径与格数——本机现打 `plain｜STAMP=none｜格=21`；③ `setup_probe.py` 补 `sys.dont_write_bytecode = True`，治「跑过一次预检→下一轮 `pycache-hygiene` 与 lint 跨轮自咬」（红因在上一轮探针，不在被测格）。名册 **19→21 格**（新增 `doctor-identity`、`probe-hygiene`）、发布侧同号 **18→20**，两侧脚本与通用格一字不差、只差 `local-thesis-e2e`；改后实测 `regress --full --private` **cells=21 绿=21 红=0 跳过=0**、`lint --private` 0/0、`check-all` 156/0/0。发布仓 `CHANGELOG.md` 未发布段已记两条；**payload 与 npm 包未重打**，按手册那条 runbook 下次发版再同号升。
  - 理由: 「两套并行」此前只活在目录命名里——SKILL.md 与全部脚本两侧逐字节同哈希、唯一差别是一个名册文件，故上一轮「skills 侧 16 文件与发布 tag 全不同哈希」的口径已被那次覆盖同步抹平（本轮实测同名 17 份全同，在此更正）；这次把差别做成可读信号（联接＋专属节），并把「设 `DOC_WORK_LIBS` 会关掉解释器重解、代价是名册两格红」这条实测代价钉死——否则下次照直觉"设变量更稳"还会重踩。
- **断言**：外部部署实测记录值得收，但必须复核后落地。**证据**：对方报的 58 文件／673,084 字节与 GitHub tree API 逐 blob 全等，SKILL.md 17,815 字节亦同；四条问题里 `rapidocr` 包名与 `-o` 建目录两条在本仓库逐行对上，另查出的 `.ps1` 缺 BOM 与名册偶发红（同一条 `regress --full --strict` 首跑 6绿2红、二跑 8绿0红，COM 报 80080005）是对方机器上没有 pwsh 依赖路径才没撞到的。**后果**：v0.1.1（tag 同名，提交 e493375）已修六处并补两条守门判据；下次收到同类反馈照「比字节→对行号→补判据」三步走。
- **断言（2026-12-15 三次核）**：GitHub doc-work 现为 6 提交（`fb0a5c7`→…→`7d18f5b`→`f480ff0`→`886848f`）、tag `v0.1.2`…`v0.1.6` 五枚，Release 仍只挂 [v0.1.2](https://github.com/12lai12/doc-work/releases/tag/v0.1.2)（具名资产 388,301 B，未随新版重打）；封装仓 main＝`dafede3`。npm 包 `dsh-plugin-doc-work` 线上 **0.1.6 已受理**（`…/dsh-plugin-doc-work/0.1.6` 文档带 shasum、`dist-tags.latest=0.1.6`，旧 0.1.1 是 payload v0.1.4 的双轨版），**发布当场 tarball 仍 404、约 10 分钟后放开**（线上包实测 364,701B、sha1 与 registry 记的 shasum 全等、payload 61 文件／687,587B、零 .pyc）；npmmirror 的 tarball 已可下载而它的文档 `dist-tags` 仍显 0.1.1（同步缓存滞后，市场按文档取版）；**0.1.6 起包版本与 payload 版本同号**，外部按 `stamp.pluginVersion` 即判特性基线。市场条目已删 `tarball:` 覆盖改走 npm 默认（目录仓提交 `2f13b77f`），**目录缓存至今零命中该包名**（实测 `discovery-compatibility-v1.json` 里 `dsh-office-tools` 命中 1、`doc-work` 命中 0）＝上架仍未生效。版本演进以 `CHANGELOG.md` 为准。**证据**：匿名 API `commits?per_page=1` 回 `886848f`、`tags` 回五枚；Release 资产匿名下载解包是 **58 文件／688,616 字节**（与 `v0.1.2` 树合计一致，仍是旧版资产——新版没重打过）。**后果**：clone／zipball 拿到的都是最新版，但 Release 那个 zip 资产停在 v0.1.2，要对外发「最新版压缩包」得重打；按旧 SHA 直连仍能取到旧内容（见下一条），别说成「旧版已彻底消失」。

## 11. 0.1.15 发布勾（2026-12-17，收第 9／10／11 三份）

- [x] 第 10 份 F1–F6 六条全落行为层；第 9 份 D3 补修（**上轮漏账的实证**：0.1.14 的 CHANGELOG 未点名、物化码 `decode_title` 无 BOM 分支原样——「修了但没记账」与「没修」在盘上不可区分，故台账行须逐条对物化码核）；封装侧两条（materialize 戳归属校验、README 卸载宣称撤回）随第 11 份落。
- [x] 名册 30→**33 格**、样本 +5、`make_fixtures` 断言 39→41；新格首跑全绿；thesis-e2e render 步补 `EXPORT_TMP=` 断言；`sweep` 归属判定四格并入 selftest（不新开名册靶面，同 0.1.10 两道判据的并入式做法）。
- [x] 门（终树）：lint 0/0、selftest FAIL 0（20 项）、make_fixtures --check 41 项 FAIL 0、`regress --full --strict` **33/33 绿 0 跳过**；**发布副本内复跑**全绿未脏零 .pyc；F5 进程内探针验 T_* 透出；F1 环境侧归因照抄评测九组对照、插件侧落点已绕开。
- [x] 上游 tag `v0.1.14`＝`b20b927`、封装 `9e84c9d`＋tag `v0.1.15` 双仓已推；`ls-remote` 走显式 ssh URL 直验四指全等（origin 的 fetch URL 被 ghfast 镜像重写、域名解析坏——直验别用它）。
- [x] payload 三口径 76/1,104,390（git 树，包壳节外 76/76 逐文件 hash 全等）、75/1,104,256（npm）、72/1,102,337（装机）；`check-version.mjs` 三方同号 PASS；tarball 645,737B sha1 `97c9866be6aa…`。
- [x] **npm 0.1.15 已发验讫**（2026-12-17 16:3x）：npmmirror 反证闭环（latest/shasum 全等/制品 HEAD 200 同字节、未卡 staged），凭证用毕即删；npmjs 直连补验与令牌撤销留用户——细账封装仓台账 v0.1.15 节。
- [ ] 市场目录文案「26 格」两处随 PR 更新（MARKET-COPY 已改 33 格）；0.1.14 版「自动清场」旧宣称在市场缓存的存活问题，发布说明覆盖之。
- 纪律回写：**发布盲区两次同构复发**（0.1.13 toc 链零覆盖→0.1.14 别名带参零覆盖）——凡新增入口/别名，同轮必须带至少一格**带参形态**的名册格才许进 CHANGELOG「新增」节；本轮已以 `measure-alias-args` 兑现，下轮 lint 若能把「路由表露出⊆名册转调」做成判据更省人，列候选不立开。
  - 理由: 该教训已两次变成盘上事故（评测方替我们跑出来的），停在口头就等第三次；候选判据写明「不立开」是因 §2 基线 6 默认不写——先靠流程记忆，第三次复发再上机器闸。
