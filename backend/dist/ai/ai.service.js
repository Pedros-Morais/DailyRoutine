"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var AiService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
const openai_1 = __importDefault(require("openai"));
let AiService = AiService_1 = class AiService {
    logger = new common_1.Logger(AiService_1.name);
    openai = null;
    constructor() {
        if (process.env.OPENAI_API_KEY) {
            this.openai = new openai_1.default({
                apiKey: process.env.OPENAI_API_KEY,
            });
            this.logger.log('OpenAI initialized successfully');
        }
        else {
            this.logger.warn('OPENAI_API_KEY not found. Using fallback mock extraction.');
        }
    }
    async extractTasksFromNote(content, noteDate) {
        if (this.openai) {
            try {
                return await this.extractWithOpenAI(content, noteDate);
            }
            catch (error) {
                this.logger.error('OpenAI extraction failed, falling back to mock:', error);
                return this.extractWithMock(content, noteDate);
            }
        }
        return this.extractWithMock(content, noteDate);
    }
    async extractWithOpenAI(content, noteDate) {
        if (!this.openai) {
            this.logger.error('OpenAI not initialized');
            return [];
        }
        const prompt = `Você é um assistente que analisa notas pessoais e extrai tarefas, compromissos e hábitos.

Data de referência: ${noteDate.toISOString().split('T')[0]}

Analise a seguinte nota e extraia:
- **Tasks**: Tarefas acionáveis (ex: "estudar", "fazer exercício")
- **Commitments**: Compromissos com horário (ex: "reunião às 15h", "dentista amanhã")
- **Habits**: Hábitos recorrentes (ex: "meditar todo dia", "ler antes de dormir")

Nota:
"""
${content}
"""

Retorne um JSON array com o seguinte formato:
[
  {
    "title": "título da tarefa",
    "description": "descrição opcional",
    "type": "task" | "commitment" | "habit",
    "date": "YYYY-MM-DD" (use a data de referência ou ajuste se mencionar "amanhã", "próxima semana", etc),
    "startTime": "HH:MM" (opcional, apenas para commitments com horário),
    "priority": "low" | "medium" | "high"
  }
]

Se não houver tarefas, retorne um array vazio [].
Responda APENAS com o JSON, sem texto adicional.`;
        const completion = await this.openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: 'Você é um assistente especializado em extrair tarefas de notas pessoais. Sempre responda apenas com JSON válido.',
                },
                {
                    role: 'user',
                    content: prompt,
                },
            ],
            temperature: 0.3,
            response_format: { type: 'json_object' },
        });
        const responseText = completion.choices[0]?.message?.content;
        if (!responseText) {
            this.logger.error('Empty response from OpenAI');
            return [];
        }
        this.logger.debug('OpenAI response:', responseText);
        let parsed;
        try {
            parsed = JSON.parse(responseText);
        }
        catch (e) {
            this.logger.error('Failed to parse OpenAI response as JSON:', responseText);
            return [];
        }
        const tasksArray = Array.isArray(parsed) ? parsed : parsed.tasks || [];
        return tasksArray.map((task) => {
            const taskDate = task.date ? new Date(task.date) : noteDate;
            let startTime;
            if (task.startTime) {
                const [hours, minutes] = task.startTime.split(':');
                startTime = new Date(taskDate);
                startTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
            }
            return {
                title: task.title,
                description: task.description,
                type: task.type || 'task',
                date: taskDate,
                startTime,
                priority: task.priority || 'medium',
            };
        });
    }
    extractWithMock(content, noteDate) {
        const tasks = [];
        const lines = content.split('\n');
        for (const line of lines) {
            const lowerLine = line.toLowerCase();
            let type = 'task';
            let title = line.trim();
            let date = new Date(noteDate);
            let priority = 'medium';
            if (!title)
                continue;
            if (lowerLine.includes('amanhã') || lowerLine.includes('tomorrow')) {
                date = new Date(noteDate);
                date.setDate(date.getDate() + 1);
            }
            if (lowerLine.startsWith('task:') ||
                lowerLine.startsWith('- [ ]') ||
                lowerLine.startsWith('tarefa:')) {
                type = 'task';
                title = line.replace(/^(task:|tarefa:|- \[ \])\s*/i, '').trim();
                tasks.push({ title, type, date, priority });
            }
            else if (lowerLine.startsWith('habit:') || lowerLine.startsWith('hábito:')) {
                type = 'habit';
                title = line.replace(/^(habit:|hábito:)\s*/i, '').trim();
                tasks.push({ title, type, date, priority });
            }
            else if (lowerLine.startsWith('commitment:') ||
                lowerLine.startsWith('event:') ||
                lowerLine.startsWith('compromisso:')) {
                type = 'commitment';
                title = line.replace(/^(commitment:|event:|compromisso:)\s*/i, '').trim();
                tasks.push({ title, type, date, priority });
            }
        }
        if (tasks.length === 0 && content.trim().length > 0) {
            const words = content.trim().split(/\s+/);
            if (words.length > 2 && words.length < 20) {
                tasks.push({
                    title: content.trim(),
                    type: 'task',
                    date: noteDate,
                    priority: 'medium',
                });
            }
        }
        return tasks;
    }
};
exports.AiService = AiService;
exports.AiService = AiService = AiService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], AiService);
//# sourceMappingURL=ai.service.js.map