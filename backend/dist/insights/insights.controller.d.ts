import { InsightsService } from './insights.service';
export declare class InsightsController {
    private readonly insightsService;
    constructor(insightsService: InsightsService);
    getDaily(req: any, date: string): Promise<{
        total: number;
        completed: number;
        percentage: number;
        message: string;
    }>;
}
