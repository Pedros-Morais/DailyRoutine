import { DailyNotesService } from './daily-notes.service';
export declare class DailyNotesController {
    private readonly dailyNotesService;
    constructor(dailyNotesService: DailyNotesService);
    create(req: any, body: {
        content: string;
        date: string;
        mood?: string;
    }): Promise<{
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
    findAll(req: any, date?: string): Promise<({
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
}
