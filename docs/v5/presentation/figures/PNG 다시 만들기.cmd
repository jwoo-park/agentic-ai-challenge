@echo off
setlocal
set "worklogNode=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if exist "%worklogNode%" goto renderBundled
node "%~dp0render.cjs" %1
goto checkStatus
:renderBundled
"%worklogNode%" "%~dp0render.cjs" %1
:checkStatus
if errorlevel 1 pause
