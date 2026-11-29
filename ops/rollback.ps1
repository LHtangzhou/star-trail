param(
    [Parameter(Mandatory = $true)]
    [string]$Version
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$releases = Join-Path $root 'releases'
$public = Join-Path $root 'public'
$target = Join-Path $releases ("v" + $Version)

if (-not (Test-Path (Join-Path $target 'index.html'))) {
    throw "目标版本不存在：$target"
}
if (Test-Path $public) {
    $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
    $backup = Join-Path $releases "before-rollback-$stamp"
    Move-Item $public $backup
    Write-Host "回滚前版本已保存：$backup"
}
Copy-Item $target $public -Recurse -Force
$info = [ordered]@{
    version      = $Version
    rolledBackAt = (Get-Date).ToString('yyyy-MM-dd HH:mm:ss')
    tag          = "v$Version"
}
$info | ConvertTo-Json | Set-Content (Join-Path $public 'version.json') -Encoding utf8
Write-Host "已回滚到 v$Version -> $public"
