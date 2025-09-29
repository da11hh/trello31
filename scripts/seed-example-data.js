#!/usr/bin/env node

/**
 * Script para criar dados de exemplo completos para demonstração
 * Comando: npm run seed:example
 */

import { db, schema } from "../server/db.ts";
import { eq } from "drizzle-orm";

const DEV_USER_ID = "550e8400-e29b-41d4-a716-446655440000";

async function createExampleData() {
  console.log("🌱 Criando dados de exemplo completos...\n");

  try {
    // 1. Garantir que o usuário de desenvolvimento existe
    const existingUser = await db.select().from(schema.users).where(eq(schema.users.id, DEV_USER_ID)).limit(1);
    if (existingUser.length === 0) {
      await db.insert(schema.users).values({
        id: DEV_USER_ID,
        email: "dev@example.com",
        name: "Development User",
        avatar: null
      });
      console.log("✅ Usuário de desenvolvimento criado");
    }

    // 2. Criar workspace de exemplo
    const workspaces = await db.insert(schema.workspaces).values({
      name: "Projeto Demo",
      description: "Workspace de demonstração com dados completos",
      ownerId: DEV_USER_ID,
    }).returning();
    const workspaceId = workspaces[0].id;
    console.log("✅ Workspace de exemplo criado");

    // 3. Criar board de exemplo
    const boards = await db.insert(schema.boards).values({
      title: "Desenvolvimento de Software",
      description: "Board completo para demonstração de funcionalidades",
      workspaceId: workspaceId,
      createdById: DEV_USER_ID,
      background: "#026AA7",
    }).returning();
    const boardId = boards[0].id;
    console.log("✅ Board de exemplo criado");

    // 4. Criar listas
    const listData = [
      { title: "Backlog", position: 0 },
      { title: "Em Desenvolvimento", position: 1 },
      { title: "Revisão", position: 2 },
      { title: "Testando", position: 3 },
      { title: "Concluído", position: 4 },
    ];

    const lists = [];
    for (const listInfo of listData) {
      const result = await db.insert(schema.boardLists).values({
        title: listInfo.title,
        boardId: boardId,
        position: listInfo.position,
      }).returning();
      lists.push(result[0]);
    }
    console.log("✅ 5 listas criadas");

    // 5. Criar etiquetas
    const labelData = [
      { name: "Bug", color: "red" },
      { name: "Feature", color: "green" },
      { name: "Urgente", color: "orange" },
      { name: "Documentação", color: "blue" },
      { name: "Revisão", color: "yellow" },
      { name: "Backend", color: "purple" },
      { name: "Frontend", color: "pink" },
    ];

    const labels = [];
    for (const labelInfo of labelData) {
      const result = await db.insert(schema.labels).values({
        name: labelInfo.name,
        color: labelInfo.color,
        boardId: boardId,
        position: labels.length,
      }).returning();
      labels.push(result[0]);
    }
    console.log("✅ 7 etiquetas criadas");

    // 6. Criar campos personalizados
    const customFields = [];
    const fieldData = [
      { name: "Prioridade", type: "dropdown", options: ["Alta", "Média", "Baixa"] },
      { name: "Estimativa (horas)", type: "number" },
      { name: "Data de Entrega", type: "date" },
      { name: "Aprovado", type: "checkbox" },
      { name: "Observações", type: "text" },
    ];

    for (const fieldInfo of fieldData) {
      const result = await db.insert(schema.customFields).values({
        name: fieldInfo.name,
        type: fieldInfo.type,
        options: fieldInfo.options || null,
        boardId: boardId,
      }).returning();
      customFields.push(result[0]);
    }
    console.log("✅ 5 campos personalizados criados");

    // 7. Criar cartões de exemplo
    const cardData = [
      {
        title: "Implementar autenticação de usuários",
        description: "Criar sistema completo de login/logout com validação\n\n**Requisitos:**\n- Login com email/senha\n- Validação de formulários\n- Redirecionamento após login\n- Logout seguro\n\n**Critérios de Aceitação:**\n- [ ] Formulário de login funcional\n- [ ] Validação de campos\n- [ ] Mensagens de erro apropriadas\n- [ ] Redirecionamento correto",
        listId: lists[1].id, // Em Desenvolvimento
        position: 0,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 dias
        labelIds: [labels[1].id, labels[5].id], // Feature, Backend
      },
      {
        title: "Corrigir bug na listagem de cartões",
        description: "Os cartões não estão sendo exibidos corretamente na lista 'Concluído'\n\n**Problema:**\nCartões marcados como concluídos não aparecem na lista correspondente.\n\n**Passos para reproduzir:**\n1. Criar um cartão\n2. Mover para 'Concluído'\n3. Verificar que não aparece\n\n**Solução esperada:**\nCartões devem aparecer imediatamente na lista de destino.",
        listId: lists[0].id, // Backlog
        position: 0,
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 dias
        labelIds: [labels[0].id, labels[2].id], // Bug, Urgente
      },
      {
        title: "Documentar API do sistema",
        description: "Criar documentação completa da API REST\n\n**Incluir:**\n- Endpoints disponíveis\n- Parâmetros de entrada\n- Respostas esperadas\n- Exemplos de uso\n- Códigos de erro\n\n**Formato:** OpenAPI/Swagger",
        listId: lists[0].id, // Backlog
        position: 1,
        labelIds: [labels[3].id], // Documentação
      },
      {
        title: "Implementar drag & drop nos cartões",
        description: "Permitir arrastar cartões entre listas\n\n**Funcionalidades:**\n- Arrastar cartões entre listas\n- Reordenar cartões dentro da mesma lista\n- Feedback visual durante o arraste\n- Salvar posições no banco de dados\n\n**Tecnologia:** @hello-pangea/dnd",
        listId: lists[2].id, // Revisão
        position: 0,
        locationName: "São Paulo, SP",
        locationAddress: "São Paulo, SP, Brasil",
        labelIds: [labels[1].id, labels[6].id], // Feature, Frontend
      },
      {
        title: "Otimizar performance do dashboard",
        description: "Melhorar tempo de carregamento da página inicial",
        listId: lists[3].id, // Testando
        position: 0,
        labelIds: [labels[6].id], // Frontend
      },
      {
        title: "Setup inicial do projeto",
        description: "Configuração inicial concluída com sucesso!",
        listId: lists[4].id, // Concluído
        position: 0,
        labelIds: [labels[1].id], // Feature
      },
    ];

    const cards = [];
    for (const cardInfo of cardData) {
      const result = await db.insert(schema.cards).values({
        title: cardInfo.title,
        description: cardInfo.description,
        listId: cardInfo.listId,
        position: cardInfo.position,
        dueDate: cardInfo.dueDate || null,
        locationName: cardInfo.locationName || null,
        locationAddress: cardInfo.locationAddress || null,
        createdById: DEV_USER_ID,
      }).returning();
      cards.push({ ...result[0], labelIds: cardInfo.labelIds });
    }
    console.log("✅ 6 cartões criados");

    // 8. Atribuir etiquetas aos cartões
    for (const card of cards) {
      if (card.labelIds) {
        for (const labelId of card.labelIds) {
          await db.insert(schema.cardLabels).values({
            cardId: card.id,
            labelId: labelId,
          });
        }
      }
    }
    console.log("✅ Etiquetas atribuídas aos cartões");

    // 9. Adicionar membro ao workspace (não existe boardMembers)
    // Workspace member já é criado automaticamente quando o usuário cria o board

    // 10. Atribuir cartões ao usuário
    for (const card of cards.slice(0, 3)) { // Atribuir 3 primeiros cartões
      await db.insert(schema.cardMembers).values({
        cardId: card.id,
        userId: DEV_USER_ID,
        assignedAt: new Date(),
      });
    }
    console.log("✅ Cartões atribuídos ao usuário");

    // 11. Criar checklists
    const checklistData = [
      {
        cardId: cards[0].id,
        title: "Lista de Verificação",
        items: [
          "Criar formulário de login",
          "Implementar validação",
          "Adicionar testes unitários",
          "Testar integração",
          "Atualizar documentação"
        ]
      },
      {
        cardId: cards[1].id,
        title: "Debug Steps",
        items: [
          "Reproduzir o problema",
          "Identificar causa raiz",
          "Implementar correção",
          "Testar correção"
        ]
      }
    ];

    for (const checklistInfo of checklistData) {
      const checklist = await db.insert(schema.checklists).values({
        title: checklistInfo.title,
        cardId: checklistInfo.cardId,
        position: 0,
      }).returning();

      for (let i = 0; i < checklistInfo.items.length; i++) {
        await db.insert(schema.checklistItems).values({
          checklistId: checklist[0].id,
          title: checklistInfo.items[i],
          completed: i < 2, // Marcar os 2 primeiros como concluídos
          position: i,
        });
      }
    }
    console.log("✅ Checklists criadas");

    // 12. Adicionar comentários
    const comments = [
      {
        cardId: cards[0].id,
        content: "Começando o desenvolvimento da autenticação. Vou usar JWT para os tokens.",
        userId: DEV_USER_ID,
      },
      {
        cardId: cards[0].id,
        content: "Validação de formulários implementada com React Hook Form + Zod.",
        userId: DEV_USER_ID,
      },
      {
        cardId: cards[1].id,
        content: "Bug identificado no filtro de listas. Working on it!",
        userId: DEV_USER_ID,
      }
    ];

    for (const comment of comments) {
      await db.insert(schema.comments).values({
        content: comment.content,
        entityType: "card",
        entityId: comment.cardId,
        createdById: comment.userId,
        createdAt: new Date(),
      });
    }
    console.log("✅ Comentários adicionados");

    // 13. Definir valores para campos personalizados
    const customFieldValues = [
      { cardId: cards[0].id, fieldId: customFields[0].id, value: "Alta" },
      { cardId: cards[0].id, fieldId: customFields[1].id, value: "40" },
      { cardId: cards[0].id, fieldId: customFields[3].id, value: "true" },
      { cardId: cards[1].id, fieldId: customFields[0].id, value: "Alta" },
      { cardId: cards[1].id, fieldId: customFields[1].id, value: "8" },
      { cardId: cards[3].id, fieldId: customFields[0].id, value: "Média" },
      { cardId: cards[3].id, fieldId: customFields[4].id, value: "Implementar usando biblioteca @hello-pangea/dnd" },
    ];

    for (const fieldValue of customFieldValues) {
      await db.insert(schema.cardCustomFieldValues).values({
        cardId: fieldValue.cardId,
        fieldId: fieldValue.fieldId,
        value: fieldValue.value,
      });
    }
    console.log("✅ Valores de campos personalizados definidos");

    // 14. Registrar algumas atividades
    const activities = [
      {
        boardId: boardId,
        userId: DEV_USER_ID,
        action: "board.created",
        details: { boardTitle: "Desenvolvimento de Software" },
      },
      {
        boardId: boardId,
        userId: DEV_USER_ID,
        action: "card.created",
        details: { cardTitle: "Implementar autenticação de usuários" },
      },
      {
        boardId: boardId,
        userId: DEV_USER_ID,
        action: "label.created",
        details: { labelName: "Bug", labelColor: "red" },
      }
    ];

    for (const activity of activities) {
      await db.insert(schema.activities).values({
        boardId: activity.boardId,
        userId: activity.userId,
        type: activity.action,
        description: JSON.stringify(activity.details),
        entityType: "board",
        entityId: activity.boardId,
        workspaceId: workspaceId,
        userId: activity.userId,
        metadata: activity.details,
        createdAt: new Date(),
      });
    }
    console.log("✅ Atividades registradas");

    console.log(`\n🎉 Dados de exemplo criados com sucesso!`);
    console.log(`📋 Board criado: "Desenvolvimento de Software"`);
    console.log(`🆔 Board ID: ${boardId}`);
    console.log(`\n💡 Acesse: http://localhost:5000/board/${boardId}`);
    console.log(`\n📊 Resumo:`);
    console.log(`   - 1 workspace`);
    console.log(`   - 1 board`);
    console.log(`   - 5 listas`);
    console.log(`   - 6 cartões`);
    console.log(`   - 7 etiquetas`);
    console.log(`   - 5 campos personalizados`);
    console.log(`   - 2 checklists`);
    console.log(`   - 3 comentários`);

  } catch (error) {
    console.error("❌ Erro ao criar dados de exemplo:", error);
    process.exit(1);
  }
}

// Executar se chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  createExampleData().catch(console.error);
}

export { createExampleData };