#!/usr/bin/env node

/**
 * Script para importar dados do sistema a partir de arquivos JSON
 * Comando: npm run import:data
 */

import { db, schema } from "../server/db.ts";
import { readFileSync, existsSync, readdirSync, statSync, cpSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const importDir = join(__dirname, "../data-export");

async function importAllData() {
  console.log("📥 Iniciando importação completa dos dados...\n");

  if (!existsSync(importDir)) {
    console.error("❌ Pasta de importação não encontrada:", importDir);
    console.log("💡 Execute primeiro: npm run export:data");
    process.exit(1);
  }

  // Verificar se existe manifesto
  const manifestPath = join(importDir, "manifest.json");
  if (existsSync(manifestPath)) {
    const manifest = JSON.parse(readFileSync(manifestPath, "utf-8"));
    console.log(`📋 Carregando exportação de: ${manifest.exportedAt}`);
    console.log(`📊 Total esperado: ${Object.values(manifest.totalRecords).reduce((a, b) => a + b, 0)} registros\n`);
  }

  try {
    // Ordem de importação respeitando dependências
    const importOrder = [
      { table: "users", schema: schema.users, file: "users.json", name: "usuários" },
      { table: "workspaces", schema: schema.workspaces, file: "workspaces.json", name: "workspaces" },
      { table: "boards", schema: schema.boards, file: "boards.json", name: "boards" },
      { table: "boardLists", schema: schema.boardLists, file: "board-lists.json", name: "listas" },
      { table: "cards", schema: schema.cards, file: "cards.json", name: "cartões" },
      { table: "labels", schema: schema.labels, file: "labels.json", name: "etiquetas" },
      { table: "boardMembers", schema: schema.boardMembers, file: "board-members.json", name: "membros de boards" },
      { table: "cardMembers", schema: schema.cardMembers, file: "card-members.json", name: "membros de cartões" },
      { table: "cardLabels", schema: schema.cardLabels, file: "card-labels.json", name: "etiquetas de cartões" },
      { table: "checklists", schema: schema.checklists, file: "checklists.json", name: "checklists" },
      { table: "checklistItems", schema: schema.checklistItems, file: "checklist-items.json", name: "itens de checklist" },
      { table: "attachments", schema: schema.attachments, file: "attachments.json", name: "anexos" },
      { table: "comments", schema: schema.comments, file: "comments.json", name: "comentários" },
      { table: "customFields", schema: schema.customFields, file: "custom-fields.json", name: "campos personalizados" },
      { table: "customFieldValues", schema: schema.customFieldValues, file: "custom-field-values.json", name: "valores de campos" },
      { table: "activities", schema: schema.activities, file: "activities.json", name: "atividades" }
    ];

    // 1. Limpar dados existentes (CUIDADO!)
    console.log("🗑️ Limpando dados existentes...");
    console.log("⚠️  ATENÇÃO: Isso irá remover TODOS os dados atuais!");
    console.log("⏳ Aguardando 3 segundos para cancelar (Ctrl+C)...");
    
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Limpar na ordem reversa para respeitar foreign keys
    for (const item of [...importOrder].reverse()) {
      try {
        await db.delete(item.schema);
        console.log(`   ✅ ${item.name} limpos`);
      } catch (error) {
        console.log(`   ⚠️ ${item.name}: ${error.message}`);
      }
    }

    // 2. Importar dados
    console.log("\n📥 Importando dados...\n");

    for (const item of importOrder) {
      const filePath = join(importDir, item.file);
      
      if (!existsSync(filePath)) {
        console.log(`   ⚠️ ${item.name}: arquivo ${item.file} não encontrado`);
        continue;
      }

      try {
        const data = JSON.parse(readFileSync(filePath, "utf-8"));
        
        if (data.length === 0) {
          console.log(`   ✅ ${item.name}: 0 registros (arquivo vazio)`);
          continue;
        }

        // Importar em lotes para evitar problemas de memória
        const batchSize = 100;
        let imported = 0;

        for (let i = 0; i < data.length; i += batchSize) {
          const batch = data.slice(i, i + batchSize);
          await db.insert(item.schema).values(batch);
          imported += batch.length;
        }

        console.log(`   ✅ ${item.name}: ${imported} registros importados`);
      } catch (error) {
        console.error(`   ❌ ${item.name}: erro - ${error.message}`);
      }
    }

    // 3. Importar páginas (se existir)
    try {
      const pagesPath = join(importDir, "pages.json");
      if (existsSync(pagesPath)) {
        console.log("📄 Importando páginas...");
        const pages = JSON.parse(readFileSync(pagesPath, "utf-8"));
        if (pages.length > 0) {
          await db.insert(schema.pages).values(pages);
          console.log(`   ✅ páginas: ${pages.length} registros importados`);
        }
      }
    } catch (error) {
      console.log(`   ⚠️ páginas: ${error.message}`);
    }

    // 4. Restaurar arquivos de upload
    const uploadsSource = join(importDir, "uploads");
    const uploadsTarget = join(__dirname, "../uploads");

    if (existsSync(uploadsSource)) {
      console.log("\n📁 Restaurando arquivos de upload...");
      
      // Criar pasta uploads se não existir
      if (!existsSync(uploadsTarget)) {
        mkdirSync(uploadsTarget, { recursive: true });
      }

      cpSync(uploadsSource, uploadsTarget, { recursive: true });
      
      // Contar arquivos
      let fileCount = 0;
      function countFiles(dir) {
        const items = readdirSync(dir);
        items.forEach(item => {
          const fullPath = join(dir, item);
          const stat = statSync(fullPath);
          if (stat.isFile()) {
            fileCount++;
          } else if (stat.isDirectory()) {
            countFiles(fullPath);
          }
        });
      }
      countFiles(uploadsTarget);
      console.log(`   ✅ ${fileCount} arquivos de upload restaurados`);
    } else {
      console.log("   ⚠️ Pasta uploads não encontrada na importação");
    }

    console.log(`\n🎉 Importação concluída com sucesso!`);
    console.log(`📂 Dados importados de: ${importDir}`);
    console.log(`\n💡 Reinicie o servidor para garantir que tudo funcione corretamente.`);

  } catch (error) {
    console.error("❌ Erro durante a importação:", error);
    process.exit(1);
  }
}

// Executar importação se chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  importAllData().catch(console.error);
}

export { importAllData };