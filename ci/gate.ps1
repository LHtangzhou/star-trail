param(
    [string]$Hub = $env:SDLC_HUB
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot

if (-not $Hub) {
    $candidates = @(
        (Join-Path $root '..\automation-hub'),
        (Join-Path $root '.automation-hub')
    )
    foreach ($c in $candidates) {
        if (Test-Path (Join-Path $c 'automations\software-development\scripts\sdlc.ps1')) {
            $Hub = (Resolve-Path $c).Path
            break
        }
    }
}

if (-not $Hub -or -not (Test-Path (Join-Path $Hub 'automations\software-development\scripts\sdlc.ps1'))) {
    throw '找不到 automation-hub；设置 SDLC_HUB 或把 hub checkout 到 .automation-hub'
}

$script = Join-Path $Hub 'automations\software-development\scripts\sdlc.ps1'
$pwsh = Join-Path $Hub 'tools\pwsh\pwsh.exe'
if (-not (Test-Path $pwsh)) { $pwsh = 'pwsh' }

& $pwsh -NoProfile -File $script gate -Full
exit $LASTEXITCODE
