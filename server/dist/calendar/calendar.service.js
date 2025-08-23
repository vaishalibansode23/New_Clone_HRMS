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
exports.CalendarService = void 0;
const inversify_1 = require("inversify");
const type_inversify_1 = require("../inversify/type.inversify");
const calendar_repo_1 = require("./calendar.repo");
let CalendarService = class CalendarService {
    constructor(calendarRepo) {
        this.calendarRepo = calendarRepo;
    }
    //TODO: Get all Holidays
    async getHoliDays(month, year) {
        const start = new Date(year, month - 1, 1);
        const end = new Date(year, month, 0);
        const result = await this.calendarRepo.getHoliDays(start, end);
        return result;
    }
    //TODO: Add Holiday
    async addHoliDay(name, date, type) {
        const result = await this.calendarRepo.addHoliDay(name, date, type);
        return result;
    }
    //TODO: Delete Holiday
    async deleteHoliDay(id) {
        const result = await this.calendarRepo.deleteHoliDay(id);
        return result;
    }
    //TODO: Update Holiday
    async updateHoliDay(id, req) {
        const result = await this.calendarRepo.updateHoliDay(id, req);
        return result;
    }
    //TODO: Get Birthdays
    async getBirthDays(month) {
        const result = await this.calendarRepo.getBirthDays(month);
        return result;
    }
};
exports.CalendarService = CalendarService;
exports.CalendarService = CalendarService = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.CalendarRepo)),
    __metadata("design:paramtypes", [calendar_repo_1.CalendarRepo])
], CalendarService);
