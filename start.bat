@echo off
cd /d "%~dp0"
start "AFitBot Docs" cmd /c "npx docusaurus serve --port 13000"
timeout /t 3 >nul
start "" http://localhost:13000/
exit
