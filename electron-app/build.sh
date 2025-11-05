#!/bin/bash

# Script de Build para Busca PJE

echo "================================================"
echo "  🔨 Build - Busca PJE Desktop App"
echo "================================================"
echo ""

# Verificar se node_modules existe
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
    echo ""
fi

# Menu de opções
echo "Escolha uma opção:"
echo ""
echo "1) Testar aplicação (npm start)"
echo "2) Build para Windows x64"
echo "3) Build para Windows x64 e x86 (32-bit e 64-bit)"
echo "4) Limpar e reinstalar dependências"
echo "5) Ver informações do projeto"
echo ""
read -p "Opção [1-5]: " opcao

case $opcao in
    1)
        echo ""
        echo "🚀 Iniciando aplicação em modo desenvolvimento..."
        npm start
        ;;
    2)
        echo ""
        echo "🔨 Gerando executável Windows x64..."
        npm run build
        echo ""
        echo "✅ Build concluído!"
        echo "📁 Executável disponível em: dist/"
        ;;
    3)
        echo ""
        echo "🔨 Gerando executáveis Windows x64 e x86..."
        npm run build-all
        echo ""
        echo "✅ Build concluído!"
        echo "📁 Executáveis disponíveis em: dist/"
        ;;
    4)
        echo ""
        echo "🧹 Limpando node_modules..."
        rm -rf node_modules package-lock.json
        echo "📦 Reinstalando dependências..."
        npm install
        echo "✅ Dependências reinstaladas!"
        ;;
    5)
        echo ""
        echo "ℹ️ Informações do Projeto:"
        echo ""
        npm run --silent info 2>/dev/null || cat package.json | grep -E '"name"|"version"|"description"'
        echo ""
        echo "Node.js: $(node --version)"
        echo "npm: $(npm --version)"
        echo "Electron: $(npx electron --version 2>/dev/null || echo 'não instalado')"
        ;;
    *)
        echo ""
        echo "❌ Opção inválida!"
        exit 1
        ;;
esac

echo ""
echo "================================================"
echo "  Concluído!"
echo "================================================"
