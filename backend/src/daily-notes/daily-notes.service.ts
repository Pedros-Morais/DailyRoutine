import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { AiService } from '../ai/ai.service';

@Injectable()
export class DailyNotesService {
    constructor(
        private prisma: PrismaService,
        private aiService: AiService,
    ) { }

    async create(userId: string, content: string, date: Date, mood?: string) {
        // Use AI service to extract tasks
        const extractedTasks = await this.aiService.extractTasksFromNote(content, date);

        return this.prisma.dailyNote.create({
            data: {
                userId,
                content,
                date,
                mood,
                tasks: {
                    create: extractedTasks.map((task) => ({
                        userId,
                        title: task.title,
                        description: task.description,
                        type: task.type,
                        date: task.date,
                        startTime: task.startTime,
                        endTime: task.endTime,
                        priority: task.priority,
                        status: 'todo',
                    })),
                },
            },
            include: {
                tasks: true,
            },
        });
    }

    async findAll(userId: string, date?: Date) {
        return this.prisma.dailyNote.findMany({
            where: {
                userId,
                ...(date ? { date } : {}),
            },
            include: { tasks: true },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string) {
        return this.prisma.dailyNote.findUnique({
            where: { id },
            include: { tasks: true },
        });
    }
}
