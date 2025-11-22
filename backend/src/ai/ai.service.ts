import { Injectable, Logger } from '@nestjs/common';
import OpenAI from 'openai';

interface ExtractedTask {
    title: string;
    description?: string;
    type: 'task' | 'commitment' | 'habit';
    date: Date;
    startTime?: Date;
    endTime?: Date;
    priority: 'low' | 'medium' | 'high';
}

@Injectable()
export class AiService {
    private readonly logger = new Logger(AiService.name);
    private openai: OpenAI | null = null;

    constructor() {
        // Initialize OpenAI only if API key is provided
        if (process.env.OPENAI_API_KEY) {
            this.openai = new OpenAI({
                apiKey: process.env.OPENAI_API_KEY,
            });
            this.logger.log('OpenAI initialized successfully');
        } else {
            this.logger.warn('OPENAI_API_KEY not found. Using fallback mock extraction.');
        }
    }

    async extractTasksFromNote(
        content: string,
        noteDate: Date,
    ): Promise<ExtractedTask[]> {
        // If OpenAI is available, use it
        if (this.openai) {
            try {
                return await this.extractWithOpenAI(content, noteDate);
            } catch (error) {
                this.logger.error('OpenAI extraction failed, falling back to mock:', error);
                return this.extractWithMock(content, noteDate);
            }
        }

        // Otherwise use mock extraction
        return this.extractWithMock(content, noteDate);
    }

    private async extractWithOpenAI(
        content: string,
        noteDate: Date,
    ): Promise<ExtractedTask[]> {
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
            model: 'gpt-4o-mini', // Modelo mais barato e rápido
            messages: [
                {
                    role: 'system',
                    content:
                        'Você é um assistente especializado em extrair tarefas de notas pessoais. Sempre responda apenas com JSON válido.',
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

        let parsed: any;
        try {
            parsed = JSON.parse(responseText);
        } catch (e) {
            this.logger.error('Failed to parse OpenAI response as JSON:', responseText);
            return [];
        }

        // Handle both array and object with tasks property
        const tasksArray = Array.isArray(parsed) ? parsed : parsed.tasks || [];

        return tasksArray.map((task: any) => {
            const taskDate = task.date ? new Date(task.date) : noteDate;
            let startTime: Date | undefined;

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

    private extractWithMock(content: string, noteDate: Date): ExtractedTask[] {
        const tasks: ExtractedTask[] = [];
        const lines = content.split('\n');

        for (const line of lines) {
            const lowerLine = line.toLowerCase();
            let type: 'task' | 'commitment' | 'habit' = 'task';
            let title = line.trim();
            let date = new Date(noteDate);
            let priority: 'low' | 'medium' | 'high' = 'medium';

            if (!title) continue;

            // Adjust date if "tomorrow" is mentioned
            if (lowerLine.includes('amanhã') || lowerLine.includes('tomorrow')) {
                date = new Date(noteDate);
                date.setDate(date.getDate() + 1);
            }

            // Detect type
            if (
                lowerLine.startsWith('task:') ||
                lowerLine.startsWith('- [ ]') ||
                lowerLine.startsWith('tarefa:')
            ) {
                type = 'task';
                title = line.replace(/^(task:|tarefa:|- \[ \])\s*/i, '').trim();
                tasks.push({ title, type, date, priority });
            } else if (lowerLine.startsWith('habit:') || lowerLine.startsWith('hábito:')) {
                type = 'habit';
                title = line.replace(/^(habit:|hábito:)\s*/i, '').trim();
                tasks.push({ title, type, date, priority });
            } else if (
                lowerLine.startsWith('commitment:') ||
                lowerLine.startsWith('event:') ||
                lowerLine.startsWith('compromisso:')
            ) {
                type = 'commitment';
                title = line.replace(/^(commitment:|event:|compromisso:)\s*/i, '').trim();
                tasks.push({ title, type, date, priority });
            }
        }

        // If no explicit tasks found, try to extract from natural language
        if (tasks.length === 0 && content.trim().length > 0) {
            // Simple heuristic: if the content is short and looks like a task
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
}
