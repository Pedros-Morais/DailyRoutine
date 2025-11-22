import { Controller, Get, Query, UseGuards, Request } from '@nestjs/common';
import { InsightsService } from './insights.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('insights')
@UseGuards(JwtAuthGuard)
export class InsightsController {
    constructor(private readonly insightsService: InsightsService) { }

    @Get('daily')
    getDaily(@Request() req, @Query('date') date: string) {
        const dateObj = date ? new Date(date) : new Date();
        return this.insightsService.getDailySummary(req.user.userId, dateObj);
    }
}
