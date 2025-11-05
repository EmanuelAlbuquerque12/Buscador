@echo off
chcp 65001 >nul
cls

echo ================================================
echo   🔨 Build - Busca PJE Desktop App
echo ================================================
echo.

REM Verificar se node_modules existe
if not exist "node_modules\" (
    echo 📦 Instalando dependências...
    call npm install
    echo.
)

echo Escolha uma opção:
echo.
echo 1) Testar aplicação (npm start)
echo 2) Build para Windows x64
echo 3) Build para Windows x64 e x86 (32-bit e 64-bit)
echo 4) Limpar e reinstalar dependências
echo 5) Ver informações do projeto
echo.
set /p opcao="Opção [1-5]: "

if "%opcao%"=="1" goto testar
if "%opcao%"=="2" goto build64
if "%opcao%"=="3" goto buildall
if "%opcao%"=="4" goto limpar
if "%opcao%"=="5" goto info

echo.
echo ❌ Opção inválida!
pause
exit /b 1

:testar
echo.
echo 🚀 Iniciando aplicação em modo desenvolvimento...
call npm start
goto fim

:build64
echo.
echo 🔨 Gerando executável Windows x64...
call npm run build
echo.
echo ✅ Build concluído!
echo 📁 Executável disponível em: dist/
goto fim

:buildall
echo.
echo 🔨 Gerando executáveis Windows x64 e x86...
call npm run build-all
echo.
echo ✅ Build concluído!
echo 📁 Executáveis disponíveis em: dist/
goto fim

:limpar
echo.
echo 🧹 Limpando node_modules...
if exist "node_modules\" rmdir /s /q node_modules
if exist "package-lock.json" del /f package-lock.json
echo 📦 Reinstalando dependências...
call npm install
echo ✅ Dependências reinstaladas!
goto fim

:info
echo.
echo ℹ️ Informações do Projeto:
echo.
type package.json | findstr /C:"\"name\"" /C:"\"version\"" /C:"\"description\""
echo.
node --version 2>nul && echo Node.js: && node --version
npm --version 2>nul && echo npm: && npm --version
npx electron --version 2>nul && echo Electron: && npx electron --version
goto fim

:fim
echo.
echo ================================================
echo   Concluído!
echo ================================================
pause
