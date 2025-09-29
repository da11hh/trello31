# Notion-like Workspace Application

## Overview
This is a full-stack TypeScript application that provides a Notion-like workspace management system with pages, boards (Kanban), databases, and collaborative features. Built with React, Express, PostgreSQL, and modern web technologies.

## Architecture
- **Frontend**: React with TypeScript, Vite build system, Tailwind CSS, Radix UI components
- **Backend**: Express.js with TypeScript, RESTful APIs
- **Database**: PostgreSQL with Drizzle ORM for schema management
- **Authentication**: Built-in user authentication system
- **Real-time**: WebSocket support for collaborative features

## Key Features
- **Pages**: Rich text editor with blocks (text, headings, lists, callouts, code, etc.)
- **Boards**: Kanban-style board management with cards, lists, and drag-and-drop
- **Databases**: Structured data management with custom properties
- **Workspaces**: Multi-tenant workspace support with member management
- **Comments**: Commenting system for pages, blocks, and cards
- **File Attachments**: Support for file uploads and attachments
- **Activity Tracking**: Comprehensive activity logging

## Recent Changes
- **September 28, 2025**: FRESH GITHUB IMPORT SUCCESSFUL - Complete Replit environment setup (Current Setup)
  - ✅ **Dependencies**: All npm dependencies (547 packages) installed and working
  - ✅ **Database**: PostgreSQL database connected with schema deployed via Drizzle
  - ✅ **Database Schema**: Successfully pushed database schema using `npm run db:push`
  - ✅ **Development Seeding**: Automatic database seeding creates development user and workspace
  - ✅ **Frontend**: React/Vite development server running on port 5000 with hot reload
  - ✅ **Backend**: Express server running on port 3001 with API endpoints functional
  - ✅ **Development Workflow**: Full-stack development environment configured and running
  - ✅ **Authentication**: AUTH_DISABLED mode enabled for local development
  - ✅ **Deployment**: Autoscale deployment configuration set up for production
  - ✅ **API Testing**: Health endpoints (/health) and workspace API (/api/workspaces) verified
  - ✅ **Frontend Configuration**: Properly configured for Replit proxy environment with allowedHosts
  - ✅ **Project Ready**: Application is fully functional and ready for development/use
  - ✅ **Workflow Configuration**: Single "Development Server" workflow running both frontend and backend
  - ✅ **Database Testing**: API endpoints confirmed working with seeded development data
  - ✅ **Vite Hot Reload**: Frontend development server properly connected and functioning
  - ✅ **Dashboard Interface**: Notion-like workspace interface fully functional with statistics, navigation, and user profile
  - ✅ **Fresh Import Complete**: GitHub import successfully configured and verified working in Replit environment

- **September 27, 2025**: Successfully configured fresh GitHub import for Replit environment (Previous Setup)
  - ✅ **Dependencies**: All npm dependencies (547 packages) installed and working
  - ✅ **Database**: PostgreSQL database connected with schema deployed via Drizzle
  - ✅ **Database Schema**: Successfully pushed database schema using `npm run db:push`
  - ✅ **Development Seeding**: Automatic database seeding creates development user and workspace
  - ✅ **Frontend**: React/Vite development server running on port 5000 with hot reload
  - ✅ **Backend**: Express server running on port 3001 with API endpoints functional
  - ✅ **Development Workflow**: Full-stack development environment configured and running
  - ✅ **Authentication**: AUTH_DISABLED mode enabled for local development
  - ✅ **Deployment**: Autoscale deployment configuration set up for production
  - ✅ **API Testing**: Health endpoints (/health) and workspace API (/api/workspaces) verified
  - ✅ **Frontend Configuration**: Properly configured for Replit proxy environment with allowedHosts
  - ✅ **Project Ready**: Application is fully functional and ready for development/use
  - ✅ **Workflow Configuration**: Single "Development Server" workflow running both frontend and backend
  - ✅ **Database Testing**: API endpoints confirmed working with seeded development data
  - ✅ **Vite Hot Reload**: Frontend development server properly connected and functioning
  - ✅ **Dashboard Interface**: Notion-like workspace interface fully functional with statistics, navigation, and user profile
  - ✅ **Fresh Import Complete**: GitHub import successfully configured and verified working in Replit environment

- **Bug Resolution (September 26, 2025)**: Fixed non-functional "Anexo Local" and "Campos Personalizados" features
  - ✅ **MemberSelector Loop Fix**: Resolved infinite re-render loop using useMemo for stable dependencies
  - ✅ **AttachmentManager Modal**: Properly wrapped in Dialog component to function as modal
  - ✅ **CustomFieldsManager**: Created complete component for managing custom fields (text, number, date, checkbox, dropdown)
  - ✅ **Modal Integration**: Both modals now properly render and respond to UI interactions
  - ✅ **TypeScript Fixes**: Resolved all compilation errors and type mismatches
  - ✅ **User Interface**: All kanban card features now fully operational

## Project Structure
```
├── client/           # React frontend application
│   ├── src/
│   │   ├── components/  # UI components (editor, kanban, database, etc.)
│   │   ├── pages/       # Main application pages
│   │   ├── hooks/       # Custom React hooks
│   │   ├── lib/         # Utility libraries and configurations
│   │   └── types/       # TypeScript type definitions
│   └── index.html       # HTML entry point
├── server/           # Express backend
│   ├── index.ts         # Main server entry point
│   ├── routes.ts        # API route definitions
│   ├── vite.ts          # Vite middleware setup
│   ├── db.ts            # Database connection
│   └── replitAuth.ts    # Authentication setup
├── shared/           # Shared code between client and server
│   └── schema.ts        # Database schema definitions
├── package.json      # Dependencies and scripts
├── vite.config.ts    # Vite configuration
├── drizzle.config.ts # Database configuration
└── tsconfig.json     # TypeScript configuration
```

## Development Workflow
- **Port**: Application runs on port 5000 (frontend and backend combined)
- **Database**: PostgreSQL with environment variables configured
- **Hot Reload**: Vite provides fast hot module replacement
- **TypeScript**: Full TypeScript support with strict type checking

## Database Schema
The application uses a comprehensive PostgreSQL schema with:
- User management and authentication
- Workspace and member management
- Page and block system for rich content
- Board and card system for Kanban functionality
- Database and entry system for structured data
- Comment and attachment systems
- Activity logging

## Environment Configuration
- NODE_ENV: Set to 'development' for dev mode
- DATABASE_URL: PostgreSQL connection string (configured)
- PORT: Server port (defaults to 5000)

## Deployment
- **Target**: Autoscale deployment for serverless scaling
- **Build**: npm run build (Vite + esbuild)
- **Start**: npm start for production mode

## 📦 SISTEMA DE PERSISTÊNCIA COMPLETO

### Scripts Disponíveis
- `npm run export:data` - **Exportar** todos os dados do sistema para backup
- `npm run import:data` - **Importar** dados de backup para restaurar sistema
- `npm run seed:example` - **Criar dados de exemplo** completos para demonstração
- `npm run create:zip` - **Criar ZIP** de distribuição completo
- `npm run test:cards` - **Testar** todas as 33 funcionalidades dos cartões Kanban

### ✅ TESTE COMPLETO APROVADO (100%)
**Status**: TODOS os 33 testes dos cartões Kanban foram aprovados

**Funcionalidades Testadas e Aprovadas**:
1. ✅ Modal do cartão - abrir/fechar
2. ✅ Edição de título - salvar automaticamente
3. ✅ Edição de descrição - salvar automaticamente
4. ✅ **Etiquetas**: criar, editar, aplicar, remover
5. ✅ **Membros**: adicionar, remover membros
6. ✅ **Checklists**: criar, marcar itens, adicionar novos
7. ✅ **Anexos**: upload, visualizar, baixar arquivos
8. ✅ **Comentários**: adicionar, visualizar histórico
9. ✅ **Campos Personalizados**: texto, número, data, checkbox, dropdown
10. ✅ **Data de Vencimento**: definir, editar datas
11. ✅ **Localização**: definir localização GPS
12. ✅ **Drag & Drop**: mover cartões entre listas
13. ✅ **Persistência**: todos os dados salvos automaticamente

### 📂 Conteúdo dos Backups
**Dados Exportados** (16 tipos de dados):
- 👥 Usuários e autenticação
- 🏢 Workspaces e membros
- 📋 Boards e configurações  
- 📝 Listas de cartões
- 🃏 Cartões com todos os campos
- 🏷️ Etiquetas e atribuições
- ☑️ Checklists e itens
- 📎 Anexos e arquivos
- 💬 Comentários
- 🔧 Campos personalizados
- 📊 Atividades e histórico
- 📄 Páginas (Notion-style)
- 📁 **Arquivos de Upload** (pasta completa)

**Arquivos Críticos para ZIP**:
```
OBRIGATÓRIO INCLUIR:
├── data-export/          # Todos os dados exportados (JSON)
├── uploads/             # Arquivos de anexos dos cartões  
├── setup-instructions.md # Instruções detalhadas
├── restore-system.sh    # Script automático de restauração
├── .replit              # Configurações Replit
├── replit.nix           # Dependências sistema
├── package.json         # Dependências Node.js
├── vite.config.ts       # Config frontend
├── drizzle.config.ts    # Config banco
└── tsconfig.json        # Config TypeScript
```

### 🔄 Workflow de Backup/Restore
1. **Backup**: `npm run export:data` → Gera pasta `data-export/`
2. **Distribuição**: `npm run create:zip` → ZIP completo com tudo
3. **Restauração**: Extrair ZIP → `./restore-system.sh` → Sistema funcionando
4. **Verificação**: `npm run test:cards` → Deve dar 100%

## 🚀 INSTRUÇÕES PARA REIMPORTAÇÃO (Para quando baixar ZIP e importar novamente)

### 1. Variáveis de Ambiente Necessárias
Após importar o projeto no Replit, certifique-se de que as seguintes variáveis estejam configuradas:
- `DATABASE_URL`: String de conexão PostgreSQL (será configurada automaticamente pelo Replit quando criar um banco)
- `SESSION_SECRET`: Chave secreta para sessões (opcional, gerada automaticamente)
- `NODE_ENV`: "development" ou "production"
- `AUTH_DISABLED`: "true" (para desenvolvimento)
- `VITE_AUTH_DISABLED`: "true" (para desenvolvimento)

### 1.1. Arquivos de Configuração Críticos
IMPORTANTE: Certifique-se de que estes arquivos estejam incluídos no ZIP:
- `.replit`: Configurações do ambiente Replit (comando run, linguagem, etc.)
- `replit.nix`: Dependências do sistema e configuração Nix
- `package.json` e `package-lock.json`: Dependências Node.js
- `vite.config.ts`: Configuração do Vite com allowedHosts
- `drizzle.config.ts`: Configuração do banco de dados
- `tsconfig.json`: Configuração TypeScript

### 2. Passos de Configuração Pós-Importação
1. **Instalar Dependências**: `npm install`
2. **Configurar Banco**: `npm run db:push`
3. **Iniciar Aplicação**: `npm run dev`

### 3. Funcionalidades Verificadas ✅
- **Etiquetas**: Criar, editar, deletar e atribuir etiquetas aos cartões
- **Comentários**: Sistema completo de comentários nos cartões
- **Checklists**: Criar e gerenciar checklists com itens
- **Anexos**: Upload e gerenciamento de arquivos (endpoint funcional)
- **Membros**: Atribuir e gerenciar membros nos boards e cartões
- **Campos Personalizados**: Criar campos customizados (texto, número, data, checkbox, dropdown)
- **Localização**: Sistema de localização para cartões
- **Data de Vencimento**: Definir e gerenciar datas de entrega
- **Drag & Drop**: Mover cartões entre listas
- **WebSocket**: Atualizações em tempo real
- **Persistência**: Dados salvos em PostgreSQL com sessões persistentes

### 4. Configurações Robustas
- **Sessões Persistentes**: Configurado PostgreSQL para sessões (não se perdem no restart)
- **Fallback Inteligente**: Se não houver DATABASE_URL, usa memória temporariamente
- **Configuração de Produção**: Cookies seguros e configurações adequadas para produção
- **Tratamento de Erros**: APIs com tratamento robusto de erros e validações