#!/usr/bin/env node

/**
 * Script para exportar todos os dados do sistema para arquivos JSON
 * Comando: npm run export:data
 */

import { db, schema } from "../server/db.ts";
import { writeFileSync, mkdirSync, existsSync, readdirSync, statSync, cpSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const exportDir = join(__dirname, "../data-export");

async function exportAllData() {
  console.log("📦 Iniciando exportação completa dos dados...\n");

  // Criar diretório de exportação
  if (!existsSync(exportDir)) {
    mkdirSync(exportDir, { recursive: true });
  }

  try {
    // 1. Exportar usuários
    console.log("👥 Exportando usuários...");
    const users = await db.select().from(schema.users);
    writeFileSync(
      join(exportDir, "users.json"),
      JSON.stringify(users, null, 2)
    );
    console.log(`   ✅ ${users.length} usuários exportados`);

    // 2. Exportar workspaces
    console.log("🏢 Exportando workspaces...");
    const workspaces = await db.select().from(schema.workspaces);
    writeFileSync(
      join(exportDir, "workspaces.json"),
      JSON.stringify(workspaces, null, 2)
    );
    console.log(`   ✅ ${workspaces.length} workspaces exportados`);

    // 3. Exportar boards
    console.log("📋 Exportando boards...");
    const boards = await db.select().from(schema.boards);
    writeFileSync(
      join(exportDir, "boards.json"),
      JSON.stringify(boards, null, 2)
    );
    console.log(`   ✅ ${boards.length} boards exportados`);

    // 4. Exportar listas
    console.log("📝 Exportando listas...");
    const lists = await db.select().from(schema.boardLists);
    writeFileSync(
      join(exportDir, "board-lists.json"),
      JSON.stringify(lists, null, 2)
    );
    console.log(`   ✅ ${lists.length} listas exportadas`);

    // 5. Exportar cartões
    console.log("🃏 Exportando cartões...");
    const cards = await db.select().from(schema.cards);
    writeFileSync(
      join(exportDir, "cards.json"),
      JSON.stringify(cards, null, 2)
    );
    console.log(`   ✅ ${cards.length} cartões exportados`);

    // 6. Exportar etiquetas
    console.log("🏷️ Exportando etiquetas...");
    const labels = await db.select().from(schema.labels);
    writeFileSync(
      join(exportDir, "labels.json"),
      JSON.stringify(labels, null, 2)
    );
    console.log(`   ✅ ${labels.length} etiquetas exportadas`);

    // 7. Exportar membros de workspace
    console.log("👤 Exportando membros de workspace...");
    let workspaceMembers = [];
    try {
      workspaceMembers = await db.select().from(schema.workspaceMembers);
    } catch (error) {
      console.log(`   ⚠️ Tabela workspaceMembers não encontrada ou vazia: ${error.message}`);
    }
    writeFileSync(
      join(exportDir, "workspace-members.json"),
      JSON.stringify(workspaceMembers, null, 2)
    );
    console.log(`   ✅ ${workspaceMembers.length} membros de workspace exportados`);

    // 8. Exportar membros de cartões
    console.log("👤 Exportando membros de cartões...");
    let cardMembers = [];
    try {
      cardMembers = await db.select().from(schema.cardMembers);
    } catch (error) {
      console.log(`   ⚠️ Tabela cardMembers não encontrada ou vazia: ${error.message}`);
    }
    writeFileSync(
      join(exportDir, "card-members.json"),
      JSON.stringify(cardMembers, null, 2)
    );
    console.log(`   ✅ ${cardMembers.length} atribuições de membros exportadas`);

    // 9. Exportar etiquetas de cartões
    console.log("🏷️ Exportando etiquetas de cartões...");
    let cardLabels = [];
    try {
      cardLabels = await db.select().from(schema.cardLabels);
    } catch (error) {
      console.log(`   ⚠️ Tabela cardLabels não encontrada ou vazia: ${error.message}`);
    }
    writeFileSync(
      join(exportDir, "card-labels.json"),
      JSON.stringify(cardLabels, null, 2)
    );
    console.log(`   ✅ ${cardLabels.length} atribuições de etiquetas exportadas`);

    // 10. Exportar checklists
    console.log("☑️ Exportando checklists...");
    const checklists = await db.select().from(schema.checklists);
    writeFileSync(
      join(exportDir, "checklists.json"),
      JSON.stringify(checklists, null, 2)
    );
    console.log(`   ✅ ${checklists.length} checklists exportadas`);

    // 11. Exportar itens de checklists
    console.log("✅ Exportando itens de checklists...");
    const checklistItems = await db.select().from(schema.checklistItems);
    writeFileSync(
      join(exportDir, "checklist-items.json"),
      JSON.stringify(checklistItems, null, 2)
    );
    console.log(`   ✅ ${checklistItems.length} itens de checklist exportados`);

    // 12. Exportar anexos
    console.log("📎 Exportando anexos...");
    const attachments = await db.select().from(schema.attachments);
    writeFileSync(
      join(exportDir, "attachments.json"),
      JSON.stringify(attachments, null, 2)
    );
    console.log(`   ✅ ${attachments.length} anexos exportados`);

    // 13. Exportar comentários
    console.log("💬 Exportando comentários...");
    const comments = await db.select().from(schema.comments);
    writeFileSync(
      join(exportDir, "comments.json"),
      JSON.stringify(comments, null, 2)
    );
    console.log(`   ✅ ${comments.length} comentários exportados`);

    // 14. Exportar campos personalizados
    console.log("🔧 Exportando campos personalizados...");
    const customFields = await db.select().from(schema.customFields);
    writeFileSync(
      join(exportDir, "custom-fields.json"),
      JSON.stringify(customFields, null, 2)
    );
    console.log(`   ✅ ${customFields.length} campos personalizados exportados`);

    // 15. Exportar valores de campos personalizados
    console.log("📋 Exportando valores de campos personalizados...");
    let customFieldValues = [];
    try {
      customFieldValues = await db.select().from(schema.cardCustomFieldValues);
    } catch (error) {
      console.log(`   ⚠️ Tabela cardCustomFieldValues não encontrada ou vazia: ${error.message}`);
    }
    writeFileSync(
      join(exportDir, "custom-field-values.json"),
      JSON.stringify(customFieldValues, null, 2)
    );
    console.log(`   ✅ ${customFieldValues.length} valores de campos exportados`);

    // 16. Exportar atividades
    console.log("📊 Exportando atividades...");
    const activities = await db.select().from(schema.activities);
    writeFileSync(
      join(exportDir, "activities.json"),
      JSON.stringify(activities, null, 2)
    );
    console.log(`   ✅ ${activities.length} atividades exportadas`);

    // 17. Exportar páginas (se existir)
    try {
      console.log("📄 Exportando páginas...");
      const pages = await db.select().from(schema.pages);
      writeFileSync(
        join(exportDir, "pages.json"),
        JSON.stringify(pages, null, 2)
      );
      console.log(`   ✅ ${pages.length} páginas exportadas`);
    } catch (error) {
      console.log("   ⚠️ Tabela pages não encontrada (esperado em algumas versões)");
    }

    // 18. Copiar pasta de uploads
    const uploadsSource = join(__dirname, "../uploads");
    const uploadsTarget = join(exportDir, "uploads");
    
    if (existsSync(uploadsSource)) {
      console.log("📁 Copiando arquivos de upload...");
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
      console.log(`   ✅ ${fileCount} arquivos de upload copiados`);
    } else {
      console.log("   ⚠️ Pasta uploads não encontrada");
    }

    // 19. Criar manifesto da exportação
    const manifest = {
      exportedAt: new Date().toISOString(),
      version: "1.0.0",
      description: "Exportação completa do sistema Kanban",
      tables: [
        "users", "workspaces", "boards", "board-lists", "cards", 
        "labels", "board-members", "card-members", "card-labels",
        "checklists", "checklist-items", "attachments", "comments",
        "custom-fields", "custom-field-values", "activities", "pages"
      ],
      includesUploads: existsSync(uploadsTarget),
      totalRecords: {
        users: users.length,
        workspaces: workspaces.length,
        boards: boards.length,
        lists: lists.length,
        cards: cards.length,
        labels: labels.length,
        workspaceMembers: workspaceMembers.length,
        cardMembers: cardMembers.length,
        cardLabels: cardLabels.length,
        checklists: checklists.length,
        checklistItems: checklistItems.length,
        attachments: attachments.length,
        comments: comments.length,
        customFields: customFields.length,
        customFieldValues: customFieldValues.length,
        activities: activities.length
      }
    };

    writeFileSync(
      join(exportDir, "manifest.json"),
      JSON.stringify(manifest, null, 2)
    );

    console.log(`\n🎉 Exportação concluída com sucesso!`);
    console.log(`📂 Dados exportados para: ${exportDir}`);
    console.log(`📊 Total de registros: ${Object.values(manifest.totalRecords).reduce((a, b) => a + b, 0)}`);
    console.log(`\n💡 Para criar um ZIP para distribuição, execute:`);
    console.log(`   cd ${exportDir}`);
    console.log(`   zip -r ../kanban-export-$(date +%Y%m%d).zip .`);

  } catch (error) {
    console.error("❌ Erro durante a exportação:", error);
    process.exit(1);
  }
}

// Executar exportação se chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  exportAllData().catch(console.error);
}

export { exportAllData };