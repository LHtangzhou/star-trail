@echo off
set "PATH=C:\Users\Administrator\Documents\deepseek-harness\default-workspace\automation-hub\tools\git\cmd;C:\Users\Administrator\Documents\deepseek-harness\default-workspace\automation-hub\tools\node;%PATH%"
"C:\Users\Administrator\Documents\deepseek-harness\default-workspace\automation-hub\tools\pwsh\pwsh.exe" -NoProfile -ExecutionPolicy Bypass -File "%~dp0.sdlc\scripts\sdlc.ps1" %*
