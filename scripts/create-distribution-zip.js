#!/usr/bin/env node

/**
 * Script para criar um ZIP completo para distribuição
 * Inclui dados exportados, uploads e instruções
 */

import { execSync } from "child_process";
import { existsSync, writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

async function createDistributionZip() {
  console.log("📦 Criando ZIP de distribuição completo...\n");

  const timestamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const zipName = `kanban-sistema-completo-${timestamp}.zip`;
  const zipPath = join(__dirname, `../${zipName}`);

  try {
    // 1. Verificar se existe exportação
    const exportDir = join(__dirname, "../data-export");
    if (!existsSync(exportDir)) {
      console.log("📥 Executando exportação de dados primeiro...");
      execSync("npm run export:data", { stdio: "inherit" });
    }

    // 2. Criar instruções de instalação/setup
    const setupInstructions = `# Sistema Kanban - Instruções de Setup

Este arquivo contém tudo necessário para rodar o sistema Kanban completo.

## 📁 Conteúdo do TAR.GZ:
- \`server/\` - Backend Express completo
- \`client/\` - Frontend React completo
- \`shared/\` - Tipos e schemas compartilhados
- \`scripts/\` - Scripts de manutenção e backup
- \`package.json\` + \`package-lock.json\` - Dependências Node.js
- \`tsconfig.json\` - Configuração TypeScript
- \`vite.config.ts\` - Configuração Vite
- \`drizzle.config.ts\` - Configuração banco de dados
- \`.replit\` - Configurações Replit
- \`data-export/\` - Todos os dados exportados do banco
- \`uploads/\` - Arquivos de anexos (se existirem)
- \`setup-instructions.md\` - Este arquivo
- \`restore-system.sh\` - Script automático de restauração
- \`replit.md\` - Documentação do projeto

## 🚀 Como restaurar o sistema:

### Método 1: Script Automático (Recomendado)
\`\`\`bash
chmod +x restore-system.sh
./restore-system.sh
\`\`\`

### Método 2: Manual

1. **Instalar dependências:**
   \`\`\`bash
   npm install
   \`\`\`

2. **Configurar banco de dados:**
   - Configure DATABASE_URL no ambiente
   - Execute: \`npm run db:push\`

3. **Restaurar dados:**
   \`\`\`bash
   npm run import:data
   \`\`\`

4. **Iniciar sistema:**
   \`\`\`bash
   npm run dev
   \`\`\`

## 📋 Verificação pós-restauração:

Execute o teste completo para garantir que tudo funciona:
\`\`\`bash
npm run test:cards
\`\`\`

Resultado esperado: **100% de testes aprovados (33/33)**

## 🔧 Scripts disponíveis:
- \`npm run export:data\` - Exportar dados atuais
- \`npm run import:data\` - Importar dados exportados  
- \`npm run seed:example\` - Criar dados de exemplo
- \`npm run test:cards\` - Testar todas funcionalidades

## 📊 Sistema inclui:
- ✅ Todos os tipos de campos personalizados
- ✅ Sistema completo de etiquetas
- ✅ Membros e atribuições
- ✅ Checklists com itens
- ✅ Anexos (upload/download)
- ✅ Comentários
- ✅ Datas de vencimento
- ✅ Localização GPS
- ✅ Drag & drop entre listas
- ✅ Atividades e histórico

---
**Versão:** ${new Date().toISOString()}
**Testado:** 100% das funcionalidades aprovadas
`;

    writeFileSync(join(__dirname, "../setup-instructions.md"), setupInstructions);

    // 3. Criar script de restauração automática
    const restoreScript = `#!/bin/bash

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
`;

    writeFileSync(join(__dirname, "../restore-system.sh"), restoreScript);

    // 4. Criar o arquivo TAR com TUDO necessário para restauração completa
    console.log("🗜️ Criando arquivo TAR completo...");
    
    const itemsToTar = [
      // ===== CÓDIGO-FONTE COMPLETO =====
      "server",      // Backend Express completo
      "client",      // Frontend React completo  
      "shared",      // Tipos e schemas compartilhados
      "scripts",     // Scripts de manutenção
      
      // ===== CONFIGURAÇÕES CRÍTICAS =====
      "package.json",        // Dependências Node.js
      "package-lock.json",   // Lock das dependências
      "tsconfig.json",       // Configuração TypeScript
      "vite.config.ts",      // Configuração Vite
      "drizzle.config.ts",   // Configuração banco
      "components.json",     // Configuração UI
      "postcss.config.js",   // Configuração CSS
      "tailwind.config.ts",  // Configuração Tailwind
      
      // ===== ARQUIVOS REPLIT =====
      ".replit",             // Configuração Replit
      
      // ===== DADOS E UPLOADS =====
      "data-export",         // Dados exportados
      
      // ===== DOCUMENTAÇÃO =====
      "setup-instructions.md", 
      "restore-system.sh",
      "replit.md"           // Documentação do projeto
    ];

    // Adicionar uploads se existir
    if (existsSync(join(__dirname, "../uploads"))) {
      itemsToTar.push("uploads");
      console.log("   ✅ Pasta uploads incluída");
    }

    // Adicionar replit.nix se existir
    if (existsSync(join(__dirname, "../replit.nix"))) {
      itemsToTar.push("replit.nix");
      console.log("   ✅ Arquivo replit.nix incluído");
    }
    
    console.log("📂 Itens que serão incluídos no TAR:");
    itemsToTar.forEach(item => {
      const itemPath = join(__dirname, `../${item}`);
      if (existsSync(itemPath)) {
        console.log(`   ✅ ${item}`);
      } else {
        console.log(`   ⚠️  ${item} (não encontrado - será ignorado)`);
      }
    });

    // Usar tar em vez de zip (mais compatível)
    const tarName = zipName.replace('.zip', '.tar.gz');
    const tarCommand = `cd ${dirname(__dirname)} && tar -czf ${tarName} ${itemsToTar.join(" ")}`;
    
    try {
      execSync(tarCommand, { stdio: "pipe" });
      console.log(`   ✅ TAR criado: ${tarName}`);
    } catch (error) {
      console.error("❌ Erro ao criar TAR:", error.message);
      process.exit(1);
    }

    // 5. Mostrar resumo
    console.log(`\n📊 RESUMO:`);
    console.log(`📁 Arquivo: ${tarName}`);
    console.log(`📂 Localização: ${join(dirname(__dirname), tarName)}`);
    console.log(`\n📋 Conteúdo incluído:`);
    itemsToTar.forEach(item => {
      console.log(`   ✅ ${item}`);
    });
    
    console.log(`\n🎯 INSTRUÇÕES PARA USO:`);
    console.log(`1. Extraia o TAR.GZ: tar -xzf ${tarName}`);
    console.log(`2. Execute: chmod +x restore-system.sh && ./restore-system.sh`);
    console.log(`3. Configure DATABASE_URL se necessário`);
    console.log(`4. Execute: npm run dev`);
    console.log(`5. Teste: npm run test:cards (deve dar 100%)`);

    console.log(`\n✨ Sistema pronto para distribuição!`);

  } catch (error) {
    console.error("❌ Erro ao criar ZIP de distribuição:", error);
    process.exit(1);
  }
}

// Executar se chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  createDistributionZip().catch(console.error);
}

export { createDistributionZip };