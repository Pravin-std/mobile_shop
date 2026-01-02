@echo off
echo ==========================================
echo   The Electronic Hospital - Startup Script
echo ==========================================

echo [1/2] Attempting to start Backend Server...

:: 1. Check if node is already in PATH
where node >nul 2>nul
if %errorlevel% equ 0 goto :FOUNDED

:: 2. Check standard install paths and add to PATH if found
if exist "C:\Program Files\nodejs\node.exe" (
    set "PATH=%PATH%;C:\Program Files\nodejs"
    goto :FOUNDED
)
if exist "C:\Program Files (x86)\nodejs\node.exe" (
    set "PATH=%PATH%;C:\Program Files (x86)\nodejs"
    goto :FOUNDED
)

:: 3. Not found
echo ERROR: Node.js is not found!
echo.
echo Please install Node.js from https://nodejs.org/
echo If you just installed it, you might need to RESTART your computer.
echo.
pause
goto :EOF

:FOUNDED
echo Node.js found.

:: Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

echo Starting server...
start "Backend Server (Port 3000)" cmd /k "node server.js"
echo Backend server started in a new window.

echo.
echo [2/2] Opening Frontend in Browser...
start http://localhost:3000

echo.
echo Done!
pause
