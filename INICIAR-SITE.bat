@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  start "" "http://127.0.0.1:8080/"
  py -3 -m http.server 8080 --bind 127.0.0.1 --directory dist
  goto :eof
)
where node >nul 2>nul
if %errorlevel%==0 (
  start "" "http://127.0.0.1:8080/"
  node servidor-local.cjs
  goto :eof
)
echo Python 3 ou Node.js nao encontrado.
echo Abrindo a versao offline, que nao precisa de servidor...
start "" "%~dp0ABRIR-SITE-OFFLINE.html"
pause
