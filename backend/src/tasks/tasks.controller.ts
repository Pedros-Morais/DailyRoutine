import { Controller, Get, Patch, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Prisma } from '@prisma/client';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Get()
    findAll(@Request() req, @Query('date') date?: string) {
        const dateObj = date ? new Date(date) : undefined;
        return this.tasksService.findAll(req.user.userId, dateObj);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() body: Prisma.TaskUpdateInput) {
        return this.tasksService.update(id, body);
    }
}
