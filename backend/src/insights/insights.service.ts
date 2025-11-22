import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class InsightsService {
    constructor(private prisma: PrismaService) { }

    async getDailySummary(userId: string, date: Date) {
        const tasks = await this.prisma.task.findMany({
            where: {
                userId,
                date,
            },
        });

        const total = tasks.length;
        const completed = tasks.filter((t) => t.status === 'done').length;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

        let message = `You have no tasks for this day.`;
        if (total > 0) {
            message = `You completed ${percentage}% of your tasks today.`;
            if (percentage === 100) message = 'Great job! You completed everything.';
            else if (percentage > 50) message = 'Good progress! Keep it up.';
        }

        return {
            total,
            completed,
            percentage,
            message,
        };
    }
}
