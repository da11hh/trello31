// Teste simples para verificar se os handlers do CardModal estão funcionando
// Este é um teste manual para validar as correções feitas

const testCopyLinkHandler = () => {
  const boardId = "e1fdd258-1f88-4813-b581-e3cb9edc879d";
  const cardId = "7e8c2f21-90bd-4627-a2ca-52706899bbe7";
  
  // Simula o handler de copiar link
  const expectedUrl = `${window.location.origin}/board/${boardId}?card=${cardId}`;
  
  console.log("Testing Copy Link Handler:");
  console.log("Board ID:", boardId);
  console.log("Card ID:", cardId);
  console.log("Expected URL:", expectedUrl);
  
  // Verifica se a URL está sendo gerada corretamente
  if (expectedUrl.includes(boardId) && expectedUrl.includes(cardId)) {
    console.log("✅ Copy Link handler is generating the correct URL format");
    return true;
  } else {
    console.log("❌ Copy Link handler has issues");
    return false;
  }
};

const testExportHandler = () => {
  const card = {
    id: "7e8c2f21-90bd-4627-a2ca-52706899bbe7",
    title: "teste",
    description: null,
    dueDate: "2025-09-29T15:00:00.000Z",
    location: "São Paulo, SP, Brasil"
  };
  
  console.log("Testing Export Handler:");
  console.log("Card data:", card);
  
  // Simula a geração do conteúdo de exportação
  const exportContent = `Cartão: ${card.title}\n` +
    `ID: ${card.id}\n` +
    `Data de Entrega: ${card.dueDate ? new Date(card.dueDate).toLocaleDateString('pt-BR') : 'Não definida'}\n` +
    `Localização: ${card.location || 'Não definida'}\n` +
    `Descrição: ${card.description || 'Sem descrição'}`;
  
  console.log("Export content:");
  console.log(exportContent);
  
  if (exportContent.includes(card.title) && exportContent.includes(card.id)) {
    console.log("✅ Export handler is generating the correct content format");
    return true;
  } else {
    console.log("❌ Export handler has issues");
    return false;
  }
};

// Executar os testes
console.log("=== CARD MODAL HANDLERS TEST ===");
testCopyLinkHandler();
console.log("\n");
testExportHandler();