import { PrismaService } from '../prisma.service';
import { Prisma } from '@prisma/client';
export declare class TasksService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(userId: string, date?: Date): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        date: Date;
        userId: string;
        title: string;
        description: string | null;
        type: string;
        startTime: Date | null;
        endTime: Date | null;
        priority: string;
        status: string;
        dailyNoteId: string | null;
    }[]>;
    update(id: string, data: Prisma.TaskUpdateInput): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        date: Date;
        userId: string;
        title: string;
        description: string | null;
        type: string;
        startTime: Date | null;
        endTime: Date | null;
        priority: string;
        status: string;
        dailyNoteId: string | null;
    }>;
}
