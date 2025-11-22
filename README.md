# Personal Routine App 📝

Um aplicativo pessoal de rotina com interface conversacional que extrai tarefas, compromissos e hábitos a partir de notas diárias em linguagem natural.

## 🎯 Visão Geral

Este é um aplicativo fullstack que permite ao usuário:
- Escrever notas do dia em um chat conversacional
- Extrair automaticamente tarefas, compromissos e hábitos das notas
- Visualizar e gerenciar a rotina diária
- Acompanhar insights e estatísticas de produtividade

## 🛠️ Stack Tecnológica

### Backend
- **Runtime**: Node.js
- **Framework**: NestJS
- **Linguagem**: TypeScript
- **Banco de Dados**: PostgreSQL
- **ORM**: Prisma 5
- **Autenticação**: JWT (Passport)
- **Containerização**: Docker

### Frontend
- **Framework**: React Native com Expo
- **Linguagem**: TypeScript
- **Navegação**: React Navigation (Stack + Bottom Tabs)
- **Estado**: Zustand
- **Estilização**: StyleSheet nativo
- **HTTP Client**: Axios

## 🎨 Design

Interface minimalista com paleta de cores roxo e preto:
- Fundo principal: `#05010A` (quase preto com tom roxo)
- Cartões: `#121018`
- Primária: `#7C3AED` (roxo)
- Texto: `#F9FAFB` (quase branco)
- Sucesso: `#22C55E`
- Alerta: `#F97316`

## 📁 Estrutura do Projeto

```
testApp/
├── backend/                 # API NestJS
│   ├── prisma/
│   │   ├── schema.prisma   # Modelos do banco
│   │   └── migrations/     # Migrações
│   ├── src/
│   │   ├── auth/           # Autenticação JWT
│   │   ├── users/          # Gerenciamento de usuários
│   │   ├── daily-notes/    # Notas diárias + extração de tarefas
│   │   ├── tasks/          # CRUD de tarefas
│   │   ├── insights/       # Estatísticas e insights
│   │   ├── prisma.service.ts
│   │   └── main.ts
│   ├── docker-compose.yml  # PostgreSQL
│   └── .env
│
└── frontend/               # App React Native
    ├── src/
    │   ├── screens/        # Telas do app
    │   │   ├── LoginScreen.tsx
    │   │   ├── RegisterScreen.tsx
    │   │   ├── ChatScreen.tsx
    │   │   ├── TasksScreen.tsx
    │   │   ├── InsightsScreen.tsx
    │   │   └── SettingsScreen.tsx
    │   ├── components/     # Componentes reutilizáveis
    │   ├── services/       # Chamadas API
    │   ├── store/          # Zustand stores
    │   ├── theme/          # Cores e espaçamento
    │   └── types/          # TypeScript types
    └── App.tsx
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- Docker Desktop
- Expo Go (no celular) ou iOS Simulator / Android Emulator

### 1. Backend

```bash
cd backend

# Iniciar PostgreSQL
docker-compose up -d

# Instalar dependências
npm install

# Gerar Prisma Client
npx prisma generate

# Executar migrations
npx prisma migrate dev

# Iniciar servidor
npm run start:dev
```

O backend estará rodando em `http://localhost:3000`

### 2. Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar Expo
npx expo start
```

Escaneie o QR code com o Expo Go ou pressione:
- `a` para Android
- `i` para iOS simulator
- `w` para web

## 📱 Funcionalidades

### Autenticação
- Registro de novo usuário
- Login com email e senha
- Armazenamento seguro de token JWT

### Chat de Notas
- Interface conversacional amigável
- Envio de notas em linguagem natural
- Extração automática de tarefas (mock com regras simples)
- Feedback em tempo real

### Rotina do Dia
- Lista de todas as tarefas extraídas
- Toggle de status (todo/done)
- Filtros por tipo (task, commitment, habit)
- Pull to refresh

### Insights
- Percentual de tarefas concluídas
- Estatísticas do dia
- Mensagens motivacionais

### Configurações
- Visualização de perfil
- Logout

## 🔧 Configuração

### Backend (.env)
```env
DATABASE_URL="postgresql://user:password@localhost:5432/routine_db?schema=public"
JWT_SECRET="super-secret-key-change-me"
PORT=3000
```

### Frontend (src/services/api.ts)
```typescript
baseURL: 'http://localhost:3000'  // Ajuste conforme necessário
```

## 🗄️ Modelo de Dados

### User
- id, name, email, passwordHash
- Relacionamentos: dailyNotes, tasks, insights, settings

### DailyNote
- id, userId, content, date, mood
- Relacionamentos: tasks

### Task
- id, userId, dailyNoteId, title, description
- type: 'task' | 'commitment' | 'habit'
- date, startTime, endTime
- priority: 'low' | 'medium' | 'high'
- status: 'todo' | 'in_progress' | 'done'

### Insight
- id, userId, period, referenceDate
- summary, dataJson

### Settings
- id, userId, notificationEnabled
- dayStartHour, dayEndHour, preferredFocusBlocks

## 🎯 Endpoints da API

### Auth
- `POST /auth/register` - Criar conta
- `POST /auth/login` - Login

### Daily Notes
- `POST /daily-notes` - Criar nota (extrai tarefas automaticamente)
- `GET /daily-notes?date=YYYY-MM-DD` - Listar notas

### Tasks
- `GET /tasks?date=YYYY-MM-DD` - Listar tarefas
- `PATCH /tasks/:id` - Atualizar tarefa

### Insights
- `GET /insights/daily?date=YYYY-MM-DD` - Insights do dia

## 🤖 Extração de Tarefas (Mock)

Atualmente usa regras simples:
- Linhas começando com `task:` ou `- [ ]` → tipo "task"
- Linhas começando com `habit:` → tipo "habit"
- Linhas começando com `commitment:` ou `event:` → tipo "commitment"
- Detecta "tomorrow" para ajustar a data

**Futuro**: Integrar com LLM (GPT-4, Claude, etc.) para extração mais inteligente.

## 🎨 Componentes Principais

### PrimaryButton
Botão primário com loading state

### TextInputField
Input de texto com label e validação

### TaskCard
Card de tarefa com checkbox e metadata

### ChatMessage
Mensagem do chat (usuário ou sistema)

## 🔐 Autenticação

- JWT armazenado no AsyncStorage via Zustand persist
- Interceptor Axios adiciona token automaticamente
- JwtAuthGuard protege rotas do backend
- Navegação condicional (AuthStack vs MainTabs)

## 📝 Próximos Passos

- [ ] Integrar LLM real para extração de tarefas
- [ ] Notificações push
- [ ] Sincronização offline
- [ ] Temas personalizáveis
- [ ] Widgets de calendário
- [ ] Exportar dados
- [ ] Insights semanais/mensais
- [ ] Gamificação (streaks, badges)

## 🐛 Troubleshooting

### Backend não inicia
```bash
# Verificar se PostgreSQL está rodando
docker ps

# Verificar porta 3000
lsof -i :3000

# Regenerar Prisma Client
npx prisma generate
```

### Frontend não conecta ao backend
- Verifique o `baseURL` em `src/services/api.ts`
- Se usando dispositivo físico, use o IP da máquina (não localhost)
- Certifique-se de que backend está rodando

### Erro de CORS
- Backend já está configurado para aceitar todas as origens em desenvolvimento

## 📄 Licença

Este é um projeto pessoal sem licença específica.

## 👤 Autor

Desenvolvido como aplicativo pessoal de rotina.

---

**Nota**: Este é um MVP. A extração de tarefas é mockada com regras simples. Para produção, integre com um LLM real.
