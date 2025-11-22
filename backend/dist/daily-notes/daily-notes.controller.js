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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DailyNotesController = void 0;
const common_1 = require("@nestjs/common");
const daily_notes_service_1 = require("./daily-notes.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let DailyNotesController = class DailyNotesController {
    dailyNotesService;
    constructor(dailyNotesService) {
        this.dailyNotesService = dailyNotesService;
    }
    create(req, body) {
        return this.dailyNotesService.create(req.user.userId, body.content, new Date(body.date), body.mood);
    }
    findAll(req, date) {
        const dateObj = date ? new Date(date) : undefined;
        return this.dailyNotesService.findAll(req.user.userId, dateObj);
    }
};
exports.DailyNotesController = DailyNotesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], DailyNotesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], DailyNotesController.prototype, "findAll", null);
exports.DailyNotesController = DailyNotesController = __decorate([
    (0, common_1.Controller)('daily-notes'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [daily_notes_service_1.DailyNotesService])
], DailyNotesController);
//# sourceMappingURL=daily-notes.controller.js.map