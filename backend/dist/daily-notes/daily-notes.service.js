"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DailyNotesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const ai_service_1 = require("../ai/ai.service");
let DailyNotesService = class DailyNotesService {
    prisma;
    aiService;
    constructor(prisma, aiService) {
        this.prisma = prisma;
        this.aiService = aiService;
    }
    async create(userId, content, date, mood) {
        const extractedTasks = await this.aiService.extractTasksFromNote(content, date);
        return this.prisma.dailyNote.create({
            data: {
                userId,
                content,
                date,
                mood,
                tasks: {
                    create: extractedTasks.map((task) => ({
                        userId,
                        title: task.title,
                        description: task.description,
                        type: task.type,
                        date: task.date,
                        startTime: task.startTime,
                        endTime: task.endTime,
                        priority: task.priority,
                        status: 'todo',
                    })),
                },
            },
            include: {
                tasks: true,
            },
        });
    }
    async findAll(userId, date) {
        return this.prisma.dailyNote.findMany({
            where: {
                userId,
                ...(date ? { date } : {}),
            },
            include: { tasks: true },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        return this.prisma.dailyNote.findUnique({
            where: { id },
            include: { tasks: true },
        });
    }
};
exports.DailyNotesService = DailyNotesService;
exports.DailyNotesService = DailyNotesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        ai_service_1.AiService])
], DailyNotesService);
//# sourceMappingURL=daily-notes.service.js.map