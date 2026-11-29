@echo off
set "PATH=C:\Program Files\Git\cmd;C:\Program Files\nodejs;%PATH%"
"C:\Program Files\PowerShell\7\pwsh.exe" -NoProfile -ExecutionPolicy Bypass -File "%~dp0.sdlc\scripts\sdlc.ps1" %*
