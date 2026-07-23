@echo off
cd /d "%~dp0"
echo ROC File Tracking System - First Time Setup
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0database\first_time_setup.ps1"
if errorlevel 1 (
  echo.
  echo Setup failed. Read the error above, then see RUN_SYSTEM_STEP_BY_STEP.md.
  pause
  exit /b 1
)
echo.
echo Setup completed. You can now run START_SYSTEM.bat.
pause
