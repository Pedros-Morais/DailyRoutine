import { TasksService } from './tasks.service';
import { Prisma } from '@prisma/client';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    findAll(req: any, date?: string): Promise<{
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
    update(id: string, body: Prisma.TaskUpdateInput): Promise<{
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
