import { PrismaService } from '../prisma.service';
import { AiService } from '../ai/ai.service';
export declare class DailyNotesService {
    private prisma;
    private aiService;
    constructor(prisma: PrismaService, aiService: AiService);
    create(userId: string, content: string, date: Date, mood?: string): Promise<{
        tasks: {
            id: string;
            date: Date;
            createdAt: Date;
            userId: string;
            title: string;
            description: string | null;
            type: string;
            startTime: Date | null;
            endTime: Date | null;
            priority: string;
            status: string;
            updatedAt: Date;
            dailyNoteId: string | null;
        }[];
    } & {
        id: string;
        content: string;
        date: Date;
        mood: string | null;
        createdAt: Date;
        userId: string;
    }>;
    findAll(userId: string, date?: Date): Promise<({
        tasks: {
            id: string;
            date: Date;
            createdAt: Date;
            userId: string;
            title: string;
            description: string | null;
            type: string;
            startTime: Date | null;
            endTime: Date | null;
            priority: string;
            status: string;
            updatedAt: Date;
            dailyNoteId: string | null;
        }[];
    } & {
        id: string;
        content: string;
        date: Date;
        mood: string | null;
        createdAt: Date;
        userId: string;
    })[]>;
    findOne(id: string): Promise<({
        tasks: {
            id: string;
            date: Date;
            createdAt: Date;
            userId: string;
            title: string;
            description: string | null;
            type: string;
            startTime: Date | null;
            endTime: Date | null;
            priority: string;
            status: string;
            updatedAt: Date;
            dailyNoteId: string | null;
        }[];
    } & {
        id: string;
        content: string;
        date: Date;
        mood: string | null;
        createdAt: Date;
        userId: string;
    }) | null>;
}
