@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 22.12 or later. & pause & exit /b 1)
if not exist dist\index.html (
  if not exist node_modules\vite call npm ci
  call npm run build
  if errorlevel 1 (pause & exit /b 1)
)
node tools\serve.mjs --open
if errorlevel 1 pause
