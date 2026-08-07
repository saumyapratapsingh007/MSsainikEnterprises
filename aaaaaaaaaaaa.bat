@echo off
setlocal
title MS Sainik Masale Launcher
cd /d "%~dp0"

where pnpm >nul 2>nul
if errorlevel 1 (
  echo.
  echo pnpm is required to run this website but was not found.
  echo Install Node.js and pnpm, then run this launcher again.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing project dependencies for the first run...
  call pnpm install
  if errorlevel 1 (
    echo.
    echo Dependency installation failed.
    pause
    exit /b 1
  )
)

echo Starting MS Sainik Masale at http://localhost:3000 ...
start "MS Sainik Masale Local Server" cmd /k "cd /d ""%~dp0"" ^&^& pnpm dev"

echo Your browser will open when the local server is ready.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$deadline = (Get-Date).AddSeconds(45); while ((Get-Date) -lt $deadline) { try { Invoke-WebRequest -UseBasicParsing 'http://localhost:3000' -TimeoutSec 2 | Out-Null; Start-Process 'http://localhost:3000'; exit 0 } catch { Start-Sleep -Seconds 1 } }; Start-Process 'http://localhost:3000'"

endlocal
