@echo off
echo ==============================================
echo Starting HOROLOGY E-Commerce Platform Setup
echo ==============================================

echo.
echo [1/4] Installing server dependencies...
cd server
call npm install
if %ERRORLEVEL% neq 0 (
    echo Error installing server dependencies.
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo [2/4] Installing client dependencies...
cd ../client
call npm install
if %ERRORLEVEL% neq 0 (
    echo Error installing client dependencies.
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo [3/4] Starting backend server in a new window...
cd ../server
start cmd /k "npm run dev"

echo.
echo [4/4] Starting frontend client in a new window...
cd ../client
start cmd /k "npm run dev"

echo.
echo ==============================================
echo HOROLOGY Client and Server are starting!
echo Backend Server: http://localhost:5000
echo Frontend Client: http://localhost:3000
echo ==============================================
