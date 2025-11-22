import { Controller, Get, Post, Body, UseGuards, Request, Query } from '@nestjs/common';
import { DailyNotesService } from './daily-notes.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('daily-notes')
@UseGuards(JwtAuthGuard)
export class DailyNotesController {
    constructor(private readonly dailyNotesService: DailyNotesService) { }

    @Post()
    create(@Request() req, @Body() body: { content: string; date: string; mood?: string }) {
        return this.dailyNotesService.create(req.user.userId, body.content, new Date(body.date), body.mood);
    }

    @Get()
    findAll(@Request() req, @Query('date') date?: string) {
        const dateObj = date ? new Date(date) : undefined;
        return this.dailyNotesService.findAll(req.user.userId, dateObj);
    }
}
