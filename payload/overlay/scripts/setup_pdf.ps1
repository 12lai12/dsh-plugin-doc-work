param(
  [string]$Index = 'https://mirrors.aliyun.com/pypi/simple/',
  [string[]]$Packages = @('pymupdf', 'pdf2docx', 'pdfplumber', 'rapidocr', 'reportlab', 'docxtpl'),
  [switch]$DryRun,
  [switch]$Force
)
$ErrorActionPreference = 'Stop'
# setup_pdf.ps1 - doc-work PDF 扩展库一键补齐（零手动配置）
# 1) 先探本机现成库（判据复用 docwk 自己的 _pylibs 解析：DOC_WORK_LIBS → 仓库 libs/ → 宿主工作区 工具/doc-pylibs）。
#    六库齐 → 直接过，不重复下载；要装进 user-site 加 -Force。
# 2) 缺才装：pip --user，镜像按 阿里→清华→默认 PyPI 依次回退（清华可能缺较新 wheel，实测 2026-12）。
# 解释器发现链与 docwk.ps1 同序：DOC_WORK_PYTHON -> PATH -> 宿主捆绑（DSH_HOME / USERPROFILE\.dsh）。
$cands = @()
if ($env:DOC_WORK_PYTHON) { $cands += $env:DOC_WORK_PYTHON }
foreach ($n in 'python', 'python3', 'py') {
  $g = Get-Command $n -ErrorAction SilentlyContinue
  if ($g) { $cands += $g.Source }
}
if ($env:DSH_HOME) { $cands += (Join-Path $env:DSH_HOME 'dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe') }
$cands += (Join-Path $env:USERPROFILE '.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe')
$py = $null; $ver = ''
foreach ($c in ($cands | Where-Object { $_ -and (Test-Path -LiteralPath $_) })) {
  $v = ''
  try { $v = (& $c -c "import sys;print('ok')" 2>$null) | Out-String } catch { $v = '' }
  if ($LASTEXITCODE -eq 0 -and $v -match 'ok') { $py = $c; break }
}
if (-not $py) { Write-Output 'NO_PYTHON: 没找到 >=3.10 解释器（Store 占位不算）；可先跑 docwk.ps1 doctor 看它报什么'; exit 1 }
$ver = (& $py -c "import sys;print('%d.%d' % sys.version_info[:2])").Trim()
Write-Output ('INTERPRETER=' + $py + ' (Python ' + $ver + ')')

# ---- 预检：本机现成库 ----
$probeOut = (& $py (Join-Path $PSScriptRoot 'setup_probe.py') 2>$null | Out-String)
$libsDir = '' ; $have = @()
foreach ($ln in ($probeOut -split '\r?\n')) {
  if ($ln -match '^LIBSDIR=(.+)$') { $libsDir = $Matches[1] }
  if ($ln -match '^HAVE=(.+)$') { $have = @($Matches[1] -split ',' | Where-Object { $_ }) }
}
Write-Output ('PREFLIGHT_LIBSDIR=' + $libsDir)
Write-Output ('PREFLIGHT_HAVE=' + ($have -join ','))
if (-not $Force -and $have.Count -ge 6) {
  Write-Output 'ALLREADY=ok（六库现成可用，跳过下载；如需装进 user-site 请加 -Force）'
  Write-Output ('DOCTOR_NEXT=pwsh -File ' + (Join-Path $PSScriptRoot 'docwk.ps1') + ' doctor')
  exit 0
}
if ($DryRun) { Write-Output 'DRY_RUN=1（将走安装路径）'; exit 0 }

# ---- 安装 ----
$usersite = (& $py -c 'import site;print(site.getusersitepackages())').Trim()
Write-Output ('USER_SITE=' + $usersite)
Write-Output ('PACKAGES=' + ($Packages -join ', '))
$tries = @($Index, 'https://mirrors.aliyun.com/pypi/simple/', 'https://pypi.tuna.tsinghua.edu.cn/simple/', '') | Where-Object { $_ -ne $null } | Select-Object -Unique
$rc = 1
foreach ($ix in $tries) {
  Write-Output ('TRY_INDEX=' + $(if ($ix) { $ix } else { '<默认 PyPI>' }))
  $pipArgs = @('-m', 'pip', 'install', '--user', '--no-warn-script-location')
  if ($ix) { $pipArgs += @('-i', $ix, '--trusted-host', ([uri]$ix).Host) }
  & $py @pipArgs @Packages
  $rc = $LASTEXITCODE
  if ($rc -eq 0) { break }
}
if ($rc -ne 0) { Write-Output ('PIP_FAIL=' + $rc + '（三源皆败：查网络/代理后重试）'); exit 1 }

# ---- 复核：体积 + 逐模块 + doctor 指引 ----
# 体积实测走 setup_probe.py --size。ps1 内联 python 串禁嵌双引号——5.1 传原生参数会切坏内层双引号（docwk.ps1 v0.1.2 同款坑）。
$sizeOut = (& $py (Join-Path $PSScriptRoot 'setup_probe.py' --size) 2>$null | Out-String)
foreach ($ln in ($sizeOut -split '\r?\n')) { if ($ln) { Write-Output $ln } }
foreach ($m in @('fitz', 'pdf2docx', 'pdfplumber', 'reportlab', 'docxtpl', 'rapidocr')) {
  $ok = $false
  & $py -c ("import " + $m) 2>$null | Out-Null
  if ($LASTEXITCODE -eq 0) { $ok = $true }
  if (-not $ok -and $m -eq 'rapidocr') { & $py -c 'import rapidocr_onnxruntime' 2>$null | Out-Null; if ($LASTEXITCODE -eq 0) { $ok = $true } }
  Write-Output ('IMPORT ' + $m + '=' + $(if ($ok) { 'ok' } else { 'MISS' }))
}
Write-Output ('DOCTOR_NEXT=pwsh -File ' + (Join-Path $PSScriptRoot 'docwk.ps1') + ' doctor')

