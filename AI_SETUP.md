# 🤖 Integração com IA - OpenAI GPT

## Configuração

O app agora usa **OpenAI GPT-4o-mini** para extrair tarefas inteligentemente das notas!

### 1. Obter API Key da OpenAI

1. Acesse [platform.openai.com](https://platform.openai.com/)
2. Faça login ou crie uma conta
3. Vá em **API Keys** no menu lateral
4. Clique em **Create new secret key**
5. Copie a chave (começa com `sk-...`)

### 2. Configurar no Backend

Adicione a chave no arquivo `.env`:

```bash
cd backend
echo 'OPENAI_API_KEY="sk-sua-chave-aqui"' >> .env
```

Ou edite manualmente o arquivo `backend/.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/routine_db?schema=public"
JWT_SECRET="super-secret-key-change-me"
PORT=3000
OPENAI_API_KEY="sk-sua-chave-aqui"
```

### 3. Reiniciar o Backend

```bash
cd backend
npm run start:dev
```

## Como Funciona

### Com OpenAI (Recomendado)
Quando você configura a API key, o sistema usa GPT-4o-mini para:

- ✅ Entender linguagem natural em português
- ✅ Extrair tarefas, compromissos e hábitos automaticamente
- ✅ Detectar datas relativas ("amanhã", "próxima semana")
- ✅ Identificar horários ("reunião às 15h")
- ✅ Classificar prioridades automaticamente
- ✅ Adicionar descrições contextuais

**Exemplo:**
```
Entrada: "Quero ir para paraty amanhã. Crie uma tarefa para eu estudar 2 horas por dia amanhã"

Saída:
- Commitment: "Ir para Paraty" (data: amanhã, prioridade: alta)
- Task: "Estudar 2 horas" (data: amanhã, prioridade: média)
```

### Sem OpenAI (Fallback)
Se não houver API key, o sistema usa regras simples:

- Detecta linhas começando com `task:`, `habit:`, `commitment:`
- Detecta checkboxes `- [ ]`
- Detecta palavra "amanhã" para ajustar data
- Funciona, mas é menos inteligente

## Custos

- **Modelo usado**: `gpt-4o-mini`
- **Custo aproximado**: $0.15 por 1 milhão de tokens de entrada
- **Uso típico**: ~200-500 tokens por nota
- **Estimativa**: Menos de $0.01 por 100 notas

Muito barato para uso pessoal! 💰

## Testando

1. Configure a API key
2. Reinicie o backend
3. No app, envie uma nota natural:
   ```
   Amanhã preciso:
   - Acordar cedo e fazer exercício
   - Reunião com o time às 14h
   - Estudar React Native por 2 horas
   - Meditar antes de dormir
   ```

4. Veja as tarefas sendo extraídas automaticamente com:
   - Tipos corretos (task/commitment/habit)
   - Datas ajustadas
   - Horários detectados
   - Prioridades inteligentes

## Logs

O sistema loga todas as interações com a IA:

```bash
# Ver logs do backend
cd backend
npm run start:dev

# Você verá:
[AiService] OpenAI initialized successfully
[AiService] OpenAI response: {"tasks": [...]}
```

## Troubleshooting

### "OpenAI not initialized"
- Verifique se a API key está no `.env`
- Reinicie o backend

### "OpenAI extraction failed"
- Verifique sua API key
- Verifique se tem créditos na conta OpenAI
- O sistema automaticamente usa fallback mock

### "Rate limit exceeded"
- Você atingiu o limite da OpenAI
- Aguarde alguns minutos
- Considere upgrade do plano

## Alternativas

Se não quiser usar OpenAI, você pode:

1. **Usar o fallback mock** (já funciona sem configurar nada)
2. **Integrar outro LLM**:
   - Anthropic Claude
   - Google Gemini
   - Llama local
   - Mistral

Basta modificar `backend/src/ai/ai.service.ts`!

---

**Nota**: A API key é secreta! Nunca compartilhe ou commite no Git.
