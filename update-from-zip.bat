@echo off
(
  setlocal EnableExtensions
  cd /d "%~dp0"
  where node >nul 2>nul
  if errorlevel 1 (
    echo [Slightly iOS] Node.js was not found in PATH. Install Node.js 18+ and retry.
    pause
    exit /b 1
  )
  node "%~dp0scripts\update-from-zip.mjs" %*
  if errorlevel 1 (
    echo.
    echo [Slightly iOS] Update failed. Review the error above.
    pause
    exit /b 1
  )
  echo.
  pause
  exit /b 0
)
