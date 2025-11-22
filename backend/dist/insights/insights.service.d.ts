import { PrismaService } from '../prisma.service';
export declare class InsightsService {
    private prisma;
    constructor(prisma: PrismaService);
    getDailySummary(userId: string, date: Date): Promise<{
        total: number;
        completed: number;
        percentage: number;
        message: string;
    }>;
}
