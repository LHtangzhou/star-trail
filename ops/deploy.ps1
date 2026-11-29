param(
    [Parameter(Mandatory = $true)]
    [string]$Version
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$dist = Join-Path $root 'dist'
$releases = Join-Path $root 'releases'
$public = Join-Path $root 'public'
$target = Join-Path $releases ("v" + $Version)

if (-not (Test-Path (Join-Path $dist 'index.html'))) {
    throw "dist/index.html 不存在；先 npm run build"
}
if (Test-Path $target) {
    throw "版本目录已存在，拒绝覆盖：$target"
}

New-Item -ItemType Directory -Force -Path $releases | Out-Null
Copy-Item $dist $target -Recurse -Force

if (Test-Path $public) {
    $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
    $prev = Join-Path $releases "previous-$stamp"
    Move-Item $public $prev
    Write-Host "上一版已保存：$prev"
}

Copy-Item $target $public -Recurse -Force
$info = [ordered]@{
    version    = $Version
    deployedAt = (Get-Date).ToString('yyyy-MM-dd HH:mm:ss')
    tag        = "v$Version"
}
# release 目录也写一份，回滚时才有 version.json
$info | ConvertTo-Json | Set-Content (Join-Path $target 'version.json') -Encoding utf8
$info | ConvertTo-Json | Set-Content (Join-Path $public 'version.json') -Encoding utf8
Write-Host "已部署 v$Version -> $public"
