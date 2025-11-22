# 🚀 Quick Start Guide

## Setup Rápido (5 minutos)

### 1. Backend

```bash
# Terminal 1 - Backend
cd backend

# Iniciar PostgreSQL
docker-compose up -d

# Instalar dependências (se ainda não fez)
npm install

# Gerar Prisma Client
npx prisma generate

# Executar migrations
npx prisma migrate dev

# Iniciar servidor
npm run start:dev
```

✅ Backend rodando em `http://localhost:3000`

### 2. Frontend

```bash
# Terminal 2 - Frontend
cd frontend

# Instalar dependências (se ainda não fez)
npm install

# Iniciar Expo
npx expo start
```

✅ Escaneie o QR code com Expo Go ou pressione `i` para iOS / `a` para Android

## Primeiro Uso

1. **Criar Conta**
   - Abra o app
   - Clique em "Don't have an account? Sign up"
   - Preencha: Nome, Email, Senha
   - Clique em "Sign Up"

2. **Usar o Chat**
   - Você será levado automaticamente para o Chat
   - Digite algo como:
     ```
     Hoje preciso:
     - [ ] Estudar React Native
     - [ ] Fazer exercícios
     commitment: Reunião às 15h
     habit: Meditar 10 minutos
     ```
   - Clique em "Send"
   - O sistema vai extrair as tarefas automaticamente!

3. **Ver Tarefas**
   - Vá para a aba "Routine"
   - Veja todas as tarefas extraídas
   - Clique para marcar como concluída

4. **Ver Insights**
   - Vá para a aba "Insights"
   - Veja seu progresso do dia

## Comandos Úteis

### Backend
```bash
# Ver logs do PostgreSQL
docker-compose logs -f

# Parar PostgreSQL
docker-compose down

# Resetar banco de dados
npx prisma migrate reset

# Abrir Prisma Studio (GUI do banco)
npx prisma studio
```

### Frontend
```bash
# Limpar cache do Expo
npx expo start -c

# Rodar no iOS Simulator
npx expo start --ios

# Rodar no Android Emulator
npx expo start --android
```

## Troubleshooting Rápido

### "Cannot connect to backend"
- Verifique se o backend está rodando: `curl http://localhost:3000`
- Se usando dispositivo físico, mude `baseURL` em `frontend/src/services/api.ts` para o IP da sua máquina

### "Port 3000 already in use"
```bash
lsof -i :3000
kill -9 <PID>
```

### "Prisma Client not generated"
```bash
cd backend
npx prisma generate
```

### Expo não conecta
```bash
cd frontend
npx expo start -c  # Limpa cache
```

## Testando a API Manualmente

```bash
# Registrar usuário
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "passwordHash": "password123"
  }'

# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Criar nota (use o token do login)
curl -X POST http://localhost:3000/daily-notes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <SEU_TOKEN>" \
  -d '{
    "content": "task: Estudar TypeScript\nhabit: Ler 30 minutos",
    "date": "2025-11-21T00:00:00.000Z"
  }'
```

## Próximos Passos

1. ✅ Criar conta e fazer login
2. ✅ Enviar primeira nota no chat
3. ✅ Ver tarefas extraídas
4. ✅ Marcar tarefas como concluídas
5. ✅ Ver insights do dia
6. 🔜 Personalizar extração de tarefas com LLM real

---

**Dica**: Mantenha ambos os terminais (backend e frontend) abertos enquanto desenvolve. O hot reload está ativo em ambos!
