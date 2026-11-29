param(
    [Parameter(Mandatory = $true)]
    [string]$Version
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$evidence = Join-Path $root "docs/releases/release-v$Version.md"
if (-not (Test-Path $evidence)) {
    throw "找不到发布证据：$evidence"
}

Set-Location $root
$branch = "change/evidence-v$Version"
$current = (& 'C:\Program Files\Git\cmd\git.exe' rev-parse --abbrev-ref HEAD | Out-String).Trim()
if ($current -ne 'main') {
    throw "当前不在 main（$current）；先切回 main"
}

# release 可能已经把证据提交到本地 main（但受保护推不上去）。
$tracked = (& 'C:\Program Files\Git\cmd\git.exe' ls-files "docs/releases/release-v$Version.md" | Out-String).Trim()
$dirty = (& 'C:\Program Files\Git\cmd\git.exe' status --porcelain | Out-String).Trim()
if (-not $tracked) {
    & 'C:\Program Files\Git\cmd\git.exe' add -f docs/releases/*.md
    & 'C:\Program Files\Git\cmd\git.exe' commit -m "docs: release evidence v$Version"
    if ($LASTEXITCODE -ne 0) { throw '证据没有变更可提交' }
}
elseif ($dirty) {
    throw "工作区不干净，且证据已跟踪；先提交或清理：`n$dirty"
}

& 'C:\Program Files\Git\cmd\git.exe' checkout -b $branch
if ($LASTEXITCODE -ne 0) { throw "创建分支失败：$branch" }

& (Join-Path $root 'sdlc.cmd') pr -Change "evidence-v$Version"
exit $LASTEXITCODE
