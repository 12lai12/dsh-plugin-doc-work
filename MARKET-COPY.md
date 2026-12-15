# doc-work · 办公文档作业技能（DSH 插件版）

把 Word / PPT / Excel / PDF 的文档作业做成**可复核的流水线**：套模板、批量改、转换、排版核验、内容提取——每条交付都能自证「扫到了什么、认不出什么、过没过」。
本插件是它的 DSH 一键安装载体：装完技能自动落到用户技能根，全程零环境变量、零手工挂载、不需要从 GitHub 取源。

> **装前看平台**：版式真值（页码/渲染）与 Excel 公式重算依赖本机 **Office COM，仅 Windows + 已装 Microsoft Office 成立**；其它环境自动降级到 LibreOffice Kit/系统通道（`render` 会打印走了哪条），降级通道的版式与页码不保证。读内容、批量改字、格式核验、套模板填表不依赖 Office。

## A. 装完立刻能干什么（零配置）

DSH 自带 Python 运行时已含 python-docx / python-pptx / openpyxl / lxml / Pillow / pypdf / pandas / numpy——这些就够跑起来：

- **Word 线**：`spec` 量模板规格（版心宽/表宽溢出/缩进异常/未识别计数）· `check` 一条命令打完全部不变式 · `fill` 按变更包逐段替换（先 dry-run）· `normalize` 查修 OOXML 子元素定序 · `render` 出整页图对照 · `toc-from-pdf` / `toc-patch` 目录页码实测与回填 · `images` 图片清点 · `quick` 轻档一键探型
- **PPT 线**：`pptx-spec` 盘版式占位符 · `pptx-fill` 按版式填充不手画 · `pptx-check` 溢出越界用 COM 实量 · `pptx-render` 按页出图
- **Excel 线**：`xlsx-spec` / `xlsx-check` / `xlsx-recalc`（重算公式缓存，防旧值假绿）
- **PDF 基础读**：`pdf` 探测结构、逐页字数清点（零配置态实测 rc=0，ENGINE=pypdf）
- **一条 `doctor`** 打印这台机器实际可用哪条通道（WORD_COM / KIT / SOFFICE / PYLIBS / PDFLIBS + 建议通道）

渲染/转换通道自动降级：**Microsoft Office COM → LibreOffice Kit → 系统 LibreOffice**，走了哪条永远打印 `CHANNEL=`——降级通道的版式差异不会瞒着你。页码与版式真值只认 Word。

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
- COM 通道（Word/PPT/Excel 实量）仅 Windows；非 Windows 自动降级到其它通道，**版式与页码不保证**。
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

技能本体开源：github.com/12lai12/doc-work。本插件 payload 对应 v0.1.10，与该版检出的仓库树逐字节一致（不含维护件 tools/；名册样本 fixtures/ 随包，装好的机器也能跑 `regress` 自验——20 格，含历轮外部评测的反形态样本；v0.1.10 起 Windows 子脚本自带执行策略旁路，5.1-only/Restricted 机器装完即用）。
