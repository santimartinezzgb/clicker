@echo off
chcp 65001 >nul
echo.
echo INICIANDO CLICKER...
echo.

REM Intentar cerrar procesos previos (silencioso)
taskkill /IM node.exe /F >nul 2>&1
taskkill /IM electron.exe /F >nul 2>&1

echo Iniciando API...
pushd %~dp0\.. >nul
start "" cmd /c "node api\server.js"
timeout /t 2 >nul

REM Comprobar API
powershell -Command "try {Invoke-WebRequest -Uri 'http://localhost:4000/api/puntuaciones' -UseBasicParsing -TimeoutSec 5; exit 0} catch {exit 1}"
if %errorlevel% neq 0 (
  echo Error al iniciar API
  exit /b 1
)

echo Iniciando Angular...
start "" cmd /c "npx ng serve --root=clicker"

REM Esperar a que el puerto 4200 responda (hasta ~60s)
powershell -Command "$i=0; while($i -lt 30 -and -not (Test-NetConnection -ComputerName 'localhost' -Port 4200 -WarningAction SilentlyContinue).TcpTestSucceeded){Start-Sleep -Seconds 2; $i++}; if(-not (Test-NetConnection -ComputerName 'localhost' -Port 4200 -WarningAction SilentlyContinue).TcpTestSucceeded){exit 1}"
if %errorlevel% neq 0 (
  echo Angular no respondió
  exit /b 1
)

echo Iniciando Electron...
start "" cmd /c "set ELECTRON_START_URL=http://localhost:4200 && npx electron . --no-sandbox"

echo Aplicación iniciada
popd >nul
exit /b 0
