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
exports.InsightsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
let InsightsService = class InsightsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getDailySummary(userId, date) {
        const tasks = await this.prisma.task.findMany({
            where: {
                userId,
                date,
            },
        });
        const total = tasks.length;
        const completed = tasks.filter((t) => t.status === 'done').length;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
        let message = `You have no tasks for this day.`;
        if (total > 0) {
            message = `You completed ${percentage}% of your tasks today.`;
            if (percentage === 100)
                message = 'Great job! You completed everything.';
            else if (percentage > 50)
                message = 'Good progress! Keep it up.';
        }
        return {
            total,
            completed,
            percentage,
            message,
        };
    }
};
exports.InsightsService = InsightsService;
exports.InsightsService = InsightsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], InsightsService);
//# sourceMappingURL=insights.service.js.map