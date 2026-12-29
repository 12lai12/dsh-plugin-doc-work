<#
.SYNOPSIS
  验证 word_pagepng.ps1 的输出目录保护闸：调用方的无关文件不得被删。

.DESCRIPTION
  外部评审 walkinglabs/awesome-deepseek-harness-plugins#184（2026-12-29）指出，旧版
  word_pagepng.ps1 会无条件 Remove-Item -Recurse -Force 调用方传入的 -OutDir，
  渲染还没开始就能把目录里无关的文件一起删掉。现改为默认拒绝非空目录（退出码 5），
  只有显式给 -Overwrite 才清。本测试把这条行为锁死，五种情形逐一断言：

    A 拒绝覆盖   非空目录且未授权 → 退出码 5；目录内的无关笔记与旧图都存活
    B 同名是文件 输出路径指向文件 → 退出码 5；该文件内容完好未被覆盖
    C 成功预览   空目录正常出图   → 退出码 0；输出目录之外的邻居文件存活
    D 授权覆盖   非空目录加 -Overwrite → 退出码 0；旧内容按授权清掉，邻居存活
    E 失败渲染   页号全部超界     → 退出码 3；邻居存活，且无 ._tmp 残留

  C/D/E 要真机 Word（或 WPS）加光栅化后端。缺环境时记 SKIP 不记 FAIL，
  这样受限机器上仍能跑 A/B 两条核心判据。

  测试根目录刻意放在仓库内（.tmp-outdir-guard）而不是 %TEMP%：本机装了安全软件时
  「Office 向自身 %TEMP% 导 PDF」会挂死（理由见 word_pagepng.ps1 的 EXPORT_TMP 段），
  放 TEMP 会让 C/D/E 假失败。

.EXAMPLE
  pwsh -File scripts/test-outdir-guard.ps1
  pwsh -File scripts/test-outdir-guard.ps1 -Keep      # 跑完留现场供人工查看
#>
param(
  [string]$Docx = "",
  [string]$NodeExe = "",
  [string]$LoCli = "",
  [switch]$Keep
)
$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$target = Join-Path $repoRoot 'payload\doc-work\scripts\word_pagepng.ps1'
if (-not (Test-Path -LiteralPath $target)) { Write-Output "找不到被测脚本: $target"; exit 2 }

# 样本自动发现：命令行指定优先，其次插件自带 fixtures
if (-not $Docx) {
  $cand = @(
    (Join-Path $repoRoot 'payload\doc-work\fixtures\sample-report.docx'),
    (Join-Path $repoRoot 'payload\doc-work\fixtures\form-baseline.docx'),
    (Join-Path $repoRoot 'fixtures\sample-report.docx')
  )
  $Docx = $cand | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
}
if (-not $Docx) { Write-Output "没有可用 docx 样本；用 -Docx <路径> 指定一份多页文档"; exit 2 }

$tmpRoot = Join-Path $repoRoot '.tmp-outdir-guard'
if (Test-Path -LiteralPath $tmpRoot) { Remove-Item -LiteralPath $tmpRoot -Recurse -Force }
New-Item -ItemType Directory -Force -Path $tmpRoot | Out-Null

$script:fail = 0
$script:skip = 0
function Say([string]$case, [bool]$ok, [string]$detail) {
  $tag = if ($ok) { 'PASS' } else { 'FAIL' }
  if (-not $ok) { $script:fail++ }
  Write-Output ($tag + '  ' + $case + '  ' + $detail)
}
function Skip([string]$case, [string]$why) {
  $script:skip++
  Write-Output ('SKIP  ' + $case + '  ' + $why)
}
function RunCase([string[]]$extra) {
  $argv = @('-File', $target, '-Path', $Docx) + $extra
  if ($NodeExe) { $argv += @('-NodeExe', $NodeExe) }
  if ($LoCli) { $argv += @('-LoCli', $LoCli) }
  $out = (& pwsh @argv 2>&1 | Out-String)
  return @{ code = $LASTEXITCODE; text = $out }
}

Write-Output ("被测脚本: " + $target)
Write-Output ("样本: " + $Docx)
Write-Output ""

# ---- A 非空目录且未授权：必须拒绝，且一个文件都不许少 ----
$a = Join-Path $tmpRoot 'A'
New-Item -ItemType Directory -Force -Path $a | Out-Null
Set-Content -LiteralPath (Join-Path $a '我的重要笔记.txt') -Value '别删我' -Encoding utf8
Set-Content -LiteralPath (Join-Path $a 'page-1.png') -Value '上一轮的旧图' -Encoding utf8
$ra = RunCase @('-Pages', '1', '-OutDir', $a)
$keepA = (Test-Path -LiteralPath (Join-Path $a '我的重要笔记.txt')) -and (Test-Path -LiteralPath (Join-Path $a 'page-1.png'))
Say 'A 拒绝覆盖非空目录' (($ra.code -eq 5) -and $keepA) ("exit=" + $ra.code + " 期望5 无关文件全存活=" + $keepA)

# ---- B 输出路径指向文件：必须拒绝且不碰该文件 ----
$bFile = Join-Path $tmpRoot 'B'
Set-Content -LiteralPath $bFile -Value '我是一个文件不是目录' -Encoding utf8
$rb = RunCase @('-Pages', '1', '-OutDir', $bFile)
$bIntact = (Get-Content -LiteralPath $bFile -Raw) -like '*我是一个文件*'
Say 'B 同名路径是文件' (($rb.code -eq 5) -and $bIntact) ("exit=" + $rb.code + " 期望5 内容完好=" + $bIntact)

# ---- C/D/E 需要真机渲染，先探一次环境 ----
$probe = RunCase @('-Pages', '1', '-OutDir', (Join-Path $tmpRoot 'probe'))
if ($probe.code -eq 4) {
  Skip 'C 成功预览' '本机 Word/COM 不可用（退出码 4）'
  Skip 'D 授权覆盖' '本机 Word/COM 不可用（退出码 4）'
  Skip 'E 失败渲染' '本机 Word/COM 不可用（退出码 4）'
} else {
  $c = Join-Path $tmpRoot 'C'
  New-Item -ItemType Directory -Force -Path $c | Out-Null
  $neighbor = Join-Path $tmpRoot '邻居文件.txt'
  Set-Content -LiteralPath $neighbor -Value '我在输出目录之外' -Encoding utf8
  $rc = RunCase @('-Pages', '1', '-OutDir', $c)
  $pngs = @(Get-ChildItem -LiteralPath $c -Filter '*.png' -ErrorAction SilentlyContinue).Count
  Say 'C 成功预览' (($rc.code -eq 0) -and ($pngs -ge 1) -and (Test-Path -LiteralPath $neighbor)) ("exit=" + $rc.code + " 出图=" + $pngs)

  $d = Join-Path $tmpRoot 'D'
  New-Item -ItemType Directory -Force -Path $d | Out-Null
  Set-Content -LiteralPath (Join-Path $d '旧内容.txt') -Value '已获授权可丢弃' -Encoding utf8
  $rd = RunCase @('-Pages', '1', '-OutDir', $d, '-Overwrite')
  $pngd = @(Get-ChildItem -LiteralPath $d -Filter '*.png' -ErrorAction SilentlyContinue).Count
  $dOk = ($rd.code -eq 0) -and (-not (Test-Path -LiteralPath (Join-Path $d '旧内容.txt'))) -and ($pngd -ge 1) -and (Test-Path -LiteralPath $neighbor)
  Say 'D 授权覆盖' $dOk ("exit=" + $rd.code + " 出图=" + $pngd)

  $e = Join-Path $tmpRoot 'E'
  New-Item -ItemType Directory -Force -Path $e | Out-Null
  $re = RunCase @('-Pages', '9999', '-OutDir', $e)
  $leaked = Test-Path -LiteralPath ($e + '._tmp')
  Say 'E 失败渲染' (($re.code -eq 3) -and (Test-Path -LiteralPath $neighbor) -and (-not $leaked)) ("exit=" + $re.code + " 期望3 ._tmp残留=" + $leaked)
}

Write-Output ""
if (-not $Keep) { Remove-Item -LiteralPath $tmpRoot -Recurse -Force -ErrorAction SilentlyContinue }
else { Write-Output ("现场保留在 " + $tmpRoot) }
Write-Output ("合计: 失败=" + $script:fail + " 跳过=" + $script:skip)
if ($script:fail -gt 0) { exit 1 }
exit 0
