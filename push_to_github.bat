@echo off
echo ==========================================
echo      GitHub Push Automation Script
echo ==========================================

:: 1. Check for Git
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed or not in your PATH.
    echo Please install Git from https://git-scm.com/downloads and try again.
    pause
    exit /b
)

echo [SUCCESS] Git is installed.

:: 2. Initialize Git
if not exist ".git" (
    echo.
    echo [1/5] Initializing Git repository...
    git init
) else (
    echo.
    echo [1/5] Git repository already initialized.
)

:: 3. Add Files
echo.
echo [2/5] Adding files...
git add .

:: 4. Commit
echo.
echo [3/5] Committing files...
git commit -m "Initial commit of Mobile Shop project"

:: 5. Branch Rename
echo.
echo [4/5] Renaming branch to 'main'...
git branch -M main

:: 6. Remote and Push
echo.
echo ==========================================
echo IMPORTANT: You need to create a NEW repository on GitHub.
echo Go to https://github.com/new and create a repository named 'mobile-shop'.
echo.
set /p REPO_URL="Enter the HTTPS URL of your new GitHub repo (e.g., https://github.com/Pravin-std/mobile-shop.git): "

if "%REPO_URL%"=="" (
    echo Invalid URL. Exiting.
    pause
    exit /b
)

echo.
echo [5/5] Pushing to GitHub...
git remote add origin %REPO_URL%
git remote set-url origin %REPO_URL%
git push -u origin main

echo.
echo ==========================================
echo               SUCCESS!
echo ==========================================
pause
