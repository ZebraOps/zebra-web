@echo off
cd /d "%~dp0"

if not exist "dist\index.html" (
  echo [!] dist\index.html 不存在，先构建：npm run build
  pause
  exit /b 1
)

set PY=
where py >nul 2>&1 && set PY=py
if "%PY%"=="" ( where python >nul 2>&1 && set PY=python )
if "%PY%"=="" (
  echo [!] 没找到 Python
  pause
  exit /b 1
)

echo.
echo   官网:      http://127.0.0.1:5180/
echo   系统文档:  http://127.0.0.1:5180/docs.html
echo   局域网:    把下面的 --bind 改成 0.0.0.0，再用 http://本机IP:5180/
echo   Ctrl+C 停止
echo.

%PY% -m http.server 5180 --bind 127.0.0.1 --directory dist
