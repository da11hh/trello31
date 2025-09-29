# Sistema Kanban - Instruções de Setup

Este arquivo contém tudo necessário para rodar o sistema Kanban completo.

## 📁 Conteúdo do TAR.GZ:
- `server/` - Backend Express completo
- `client/` - Frontend React completo
- `shared/` - Tipos e schemas compartilhados
- `scripts/` - Scripts de manutenção e backup
- `package.json` + `package-lock.json` - Dependências Node.js
- `tsconfig.json` - Configuração TypeScript
- `vite.config.ts` - Configuração Vite
- `drizzle.config.ts` - Configuração banco de dados
- `.replit` - Configurações Replit
- `data-export/` - Todos os dados exportados do banco
- `uploads/` - Arquivos de anexos (se existirem)
- `setup-instructions.md` - Este arquivo
- `restore-system.sh` - Script automático de restauração
- `replit.md` - Documentação do projeto

## 🚀 Como restaurar o sistema:

### Método 1: Script Automático (Recomendado)
```bash
chmod +x restore-system.sh
./restore-system.sh
```

### Método 2: Manual

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Configurar banco de dados:**
   - Configure DATABASE_URL no ambiente
   - Execute: `npm run db:push`

3. **Restaurar dados:**
   ```bash
   npm run import:data
   ```

4. **Iniciar sistema:**
   ```bash
   npm run dev
   ```

## 📋 Verificação pós-restauração:

Execute o teste completo para garantir que tudo funciona:
```bash
npm run test:cards
```

Resultado esperado: **100% de testes aprovados (33/33)**

## 🔧 Scripts disponíveis:
- `npm run export:data` - Exportar dados atuais
- `npm run import:data` - Importar dados exportados  
- `npm run seed:example` - Criar dados de exemplo
- `npm run test:cards` - Testar todas funcionalidades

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
**Versão:** 2025-09-29T03:02:15.073Z
**Testado:** 100% das funcionalidades aprovadas
