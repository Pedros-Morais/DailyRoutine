import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class TasksService {
    constructor(private prisma: PrismaService) { }

    async findAll(userId: string, date?: Date) {
        return this.prisma.task.findMany({
            where: {
                userId,
                ...(date ? { date } : {}),
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    async update(id: string, data: Prisma.TaskUpdateInput) {
        return this.prisma.task.update({
            where: { id },
            data,
        });
    }
}
