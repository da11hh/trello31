#!/bin/bash

echo "🚀 Iniciando restauração automática do Sistema Kanban..."
echo ""

# Verificar se npm está disponível
if ! command -v npm &> /dev/null; then
    echo "❌ npm não encontrado. Instale Node.js primeiro."
    exit 1
fi

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

# Verificar se DATABASE_URL está configurado
if [ -z "$DATABASE_URL" ]; then
    echo "⚠️  DATABASE_URL não configurado."
    echo "💡 Configure DATABASE_URL e execute: npm run db:push"
    echo "💡 Depois execute: npm run import:data"
    echo ""
    echo "🌱 Ou para dados de exemplo: npm run seed:example"
    exit 0
fi

# Configurar banco
echo "🗄️  Configurando banco de dados..."
npm run db:push

# Importar dados
echo "📥 Importando dados..."
npm run import:data

echo ""
echo "🎉 Restauração concluída!"
echo "💡 Inicie o sistema com: npm run dev"
echo "🧪 Teste com: npm run test:cards"
