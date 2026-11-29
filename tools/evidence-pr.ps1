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
$current = (& 'C:\Program Files\Git\cmd\git.exe' rev-parse --abbrev-ref HEAD).Trim()
if ($current -ne 'main') {
    throw "当前不在 main（$current）；先切回 main"
}

& 'C:\Program Files\Git\cmd\git.exe' checkout -b $branch
& 'C:\Program Files\Git\cmd\git.exe' add -f docs/releases/*.md
& 'C:\Program Files\Git\cmd\git.exe' commit -m "docs: release evidence v$Version"
if ($LASTEXITCODE -ne 0) {
    throw '证据没有变更可提交（可能已经在 main 上）'
}

& (Join-Path $root 'sdlc.cmd') pr -Change "evidence-v$Version"
exit $LASTEXITCODE
