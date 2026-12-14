@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Chua tim thay Node.js. Hay cai Node.js 18 tro len tu https://nodejs.org/
  pause
  exit /b 1
)
start "" cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:8080"
echo Lop 6 Learning dang khoi dong tai http://localhost:8080
 echo Giu cua so nay mo trong khi su dung website. Nhan Ctrl+C de dung may chu.
node server.js
pause
