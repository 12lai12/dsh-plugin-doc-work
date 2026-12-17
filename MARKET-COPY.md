# doc-work · 办公文档作业技能（DSH 插件版）

**一句话**：它不只是帮你改文档，而是让每一份交付都能自己作证——扫到了什么、认不出什么、哪条判据过了、哪条会咬人。

把 Word / PPT / Excel / PDF 的作业做成**可复核的流水线**：套模板排版、批量改字、格式转换、整页出图对照、交付件核验。
本插件是它的 DSH 一键安装载体：装完技能自动落到用户技能根，全程零环境变量、零手工挂载、不需要从 GitHub 取源。

## 凭什么跟别的 office 技能不一样

1. **假绿会变红，而且是被机器判红。** 文档工具最贵的事故不是报错，是「全绿交付了错东西」。这里每条判据都有退码语义：
   渲染少出一张图 → 退 3 并点名缺哪页；扫描件硬转 docx → 退 5 拒绝，而不是产出一个看似成功的空壳；
   Excel 公式缓存是旧值 → 重算比对后出声。目录页码不靠估——实测回填，两套程序量出来差 1 页会写进交付说明而不是瞒着你。
2. **自带回归名册，改技能必须附输出。** 33 格「历史翻车样本 × 判据」矩阵（`docwk.py regress`）＋ 断言自检（`selftest`
   专门验证每条判据真的会咬人）＋ 技能自审（`skill_lint` 查交叉引用断裂、个案数值泄漏、判据没探针、发布物带本机痕迹）。
   这三层在同类技能里罕见：它意味着你拿到的判据是被反复证伪过的，不是 prompt 里的一句愿望。
3. **中文排版专用判据。** 首行缩进 `firstLine` 与 `firstLineChars` 双声明打架、汉字 run 缺 `w:eastAsia` 声明导致字体被替代、
   图注有编号却没被正文引用、封面填空线只是下划线字符、页眉页脚 PAGE 域散落在多个部件、混合全半角括号与双标点——
   这些英文 office 技能不会管的坑，是中文办公文档最常翻车的地方。
4. **双套件实量：微软 Office 与 WPS 都算一等公民（v0.1.12 起）。** 版式、页码、公式重算、PPT 文字溢出，
   两侧都走真实 COM 实测而不是「没装 Office 就降级估一下」。WPS 一侧还能直接吃 .wps/.et/.dps 原生格式，
   并支持金山自带的命令行转换器作为免 COM 备份通道——沙箱禁跨进程 RPC 时那条路还走得通。国内用户的常态环境被照顾到了。
5. **走了哪条通道，永远自己说出来。** `CHANNEL=word / wps / kit / lo` 打在输出里，降级带来的版式差异写进交付说明，
   不让你拿着一张 LibreOffice 版式的截图去跟 Word 打开的人争论页码。

> **装前看平台**：版式真值与公式重算走本机办公软件的自动化接口——**仅 Windows**，微软 Office 与 WPS 12 均实测可用（`doctor` 一条命令打印这台机器实际命中哪一侧、版本与可用能力）。非 Windows 自动降级到 LibreOffice Kit / 系统通道并如实打印。读内容、批量改字、格式核验、套模板填表不依赖任何办公软件。

## A. 装完立刻能干什么（零配置）

DSH 自带 Python 运行时已含 python-docx / python-pptx / openpyxl / lxml / Pillow / pypdf / pandas / numpy——这些就够跑起来：

- **Word 线**：`spec` 量模板规格（版心宽/表宽溢出/缩进异常/未识别计数）· `check` 一条命令打完全部不变式 · `fill` 按变更包逐段替换（先 dry-run）· `normalize` 查修 OOXML 子元素定序 · `render` 出整页图对照 · `toc-from-pdf` / `toc-patch` 目录页码实测与回填 · `images` 图片清点 · `quick` 轻档一键探型
- **PPT 线**：`pptx-spec` 盘版式占位符 · `pptx-fill` 按版式填充不手画 · `pptx-check` 溢出越界用 COM 实量 · `pptx-render` 按页出图
- **Excel 线**：`xlsx-spec` / `xlsx-check` / `xlsx-recalc`（重算公式缓存，防旧值假绿）
- **PDF 基础读**：`pdf` 探测结构、逐页字数清点（零配置态实测 rc=0，ENGINE=pypdf）
- **一条 `doctor`** 打印这台机器实际可用哪条通道：OFFICE（微软侧与 WPS 侧各命中什么、版本、注册是否被写坏）· WORD_COM / EXCEL_COM / PPT_COM（各走哪一侧）· WPSCLI · KIT · SOFFICE · PYLIBS · PDFLIBS ＋ 建议通道

渲染/转换通道自动降级：**微软 Office COM → WPS COM → LibreOffice Kit → 系统 LibreOffice**，走了哪条永远打印 `CHANNEL=word / wps / kit / lo`——降级带来的版式与分页差不会瞒着你，交付说明里会写明口径来源。页码与版式以**接收方实际打开的那套软件**为准：本机对照实测两侧统计口径一致（跨版本未验），所以量过再报，不空口保证。

## B. 跑一次 setup_pdf 之后才有的（PDF 扩展）

一条命令补齐六个扩展库（本机已有现成库时预检命中、直接跳过下载）：

- `pdf-render` 整页出图（需 pymupdf——未装时实测直接退 4 报缺库，不属零配置）· `ocr` 扫描件离线 OCR（rapidocr，文本级抽取，量级约 10s/页）· `pdf2docx` / `quick IN.pdf OUT.docx` 文本层 PDF 转可编辑 docx · `pdfplumber` 表格抽取 · `reportlab` 生成 PDF · `docxtpl` 模板填充

pip --user 装进宿主解释器，**需要下载合计约 60MB 量级**，首装耗时看网络从数分钟到更久（内置阿里→清华→PyPI 三源回退；慢或卡可 `-Packages` 分批装，或把 `-Index` 置空走默认源）。诚实说明：60MB 级大轮子的完整下载未在开发机网络环境验通（小包的安装链已端到端实测通过，大轮子属「网络条件未验」）；国内常规网络预期可用。装完用 `doctor` 复核，PDFLIBS 应显示就绪。

## C. 它真正治的是「静默假绿」

文档工具的常见事故不是报错，而是**全绿交付了错东西**。本技能把这些变成机器断言：

- **目录页码与实际分页差 1**：Word 重排后目录不会自己跟着变——`toc-from-pdf` 从渲染结果实测页码、`toc-patch` 回填，不靠猜；
- **渲染「成功」其实少出图**：`render` 断言图数＝页数，少了直接判红退 3，不会拿着缺页的截图组交差；
- **扫描件硬转成空壳**：`quick` 先判型，无文本层的扫描件拒绝硬转（退 5 报超范围），而不是产出「看似成功」的空白 docx。

## D. 边界（明确不干什么）

- 只在 DSH 里生效：这是 Agent Skill 载体，装好后由会话按任务自动触发，不是给其它编辑器用的库。
- COM 通道（Word/PPT/Excel 实量）仅 Windows，微软 Office 与 WPS 12 均已实测；非 Windows 自动降级到其它通道，**版式与页码不保证**。
- 版面级还原、手写体、印章类 OCR 不承诺（只承诺文本级抽取）。
- PDF 扩展未安装时，相关子命令如实报缺并给出路，不假成功。
- 安装或升级后需重启一次 DSH，技能才会装载。
- 卸载后技能目录会残留（插件框架无卸载钩子）：手删 `~/.dsh/skills/doc-work`；整目录删不动时先掏空内容（监视句柄只钉目录层）。

## E. 退出码（agent 判读用）

| 码 | 含义 |
|---|---|
| 0 | 通过 |
| 1 | 断言失败 |
| 2 | 用法错误 |
| 3 | 渲不出图 |
| 4 | Word/COM 不可用或所需库缺位（已尝试降级） |
| 5 | 扫描件超范围（quick 判型） |

---

技能本体开源：github.com/12lai12/doc-work。本插件 payload 对应 v0.1.14（本包 0.1.15），与该版检出的仓库树逐字节一致（除 payload CHANGELOG 的包壳节；不含维护件 tools/；名册样本 fixtures/ 随包，装好的机器也能跑 `regress` 自验——33 格（含 6 格专测 WPS 通道：KWPS 出图、KET 重算、KWPP 量溢出、.wps 往返、WPS 命令行转换、钉通道不许谎报；第八份评测补的四格：toc 两条路、强制 Kit 渲图、分列不串标、fill 形态错；第十份评测补的三格：量测别名带参转调、packs 三种带病形态、toc-patch 全 miss 判红），含历轮外部评测的反形态样本；v0.1.10 起 Windows 子脚本自带执行策略旁路，5.1-only/Restricted 机器装完即用；v0.1.12 起 WPS 成为正式通道）。

## F. 市场条目描述（提交目录仓用）

**zh**

> 面向 Word/PPT/Excel/PDF 的作业技能，强项是让交付**可自证**：33 格回归名册＋断言自检＋退码分级，把「全绿却交错」判成红；中文排版专用判据（eastAsia 字体、缩进双声明、图注引用、目录页码实测回填）；Windows 下微软 Office 与 WPS 双套件实量版式与页码，还能直接吃 .wps/.et/.dps 原件；装完即用，走了哪条通道永远自己说。

**en**

> Office document skill for Word/PPT/Excel/PDF whose strength is self-auditing deliverables: a 30-cell regression roster, self-tests that prove each assertion bites, and exit-code semantics that turn "all green, wrong file" into a red failure. Purpose-built checks for CJK typography (eastAsia fonts, conflicting indent declarations, caption references, measured TOC page numbers). On Windows it measures layout and pagination through real COM with either Microsoft Office or WPS 12, reads native .wps/.et/.dps originals, and always prints which channel was used.
