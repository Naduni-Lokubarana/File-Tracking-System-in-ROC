@echo off
cd /d "%~dp0"
if not exist "server\.env" (
  echo server\.env is missing.
  echo Run SETUP_FIRST_TIME.bat first.
  pause
  exit /b 1
)
if not exist "node_modules" (
  echo Installing missing Node.js packages...
  call npm install
  if errorlevel 1 (
    echo npm install failed.
    pause
    exit /b 1
  )
)
echo Starting frontend and backend...
echo Open http://localhost:5173 after both services start.
call npm run dev:full
pause
