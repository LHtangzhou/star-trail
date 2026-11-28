@echo off
set "PATH=C:\Users\Administrator\Documents\deepseek-harness\default-workspace\sdlc-kit\tools\git\cmd;%PATH%"
pwsh -NoProfile -ExecutionPolicy Bypass -File "%~dp0.sdlc\scripts\sdlc.ps1" %*
