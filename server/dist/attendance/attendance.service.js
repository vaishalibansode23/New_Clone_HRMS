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
exports.AttendanceService = void 0;
const inversify_1 = require("inversify");
const type_inversify_1 = require("../inversify/type.inversify");
const attendance_repo_1 = require("./attendance.repo");
let AttendanceService = class AttendanceService {
    constructor(attendanceRepo) {
        this.attendanceRepo = attendanceRepo;
    }
    //TODO: Get attendance
    async getAttendance(id, month, year, type = "monthly", week) {
        const result = await this.attendanceRepo.getAttendance(id, month, year, type, week);
        return result;
    }
    //TODO: Checkin employee
    async checkIn(id) {
        const result = await this.attendanceRepo.checkIn(id);
        return result;
    }
    //TODO: Checkout employee
    async checkOut(id) {
        const result = await this.attendanceRepo.checkOut(id);
        return result;
    }
};
exports.AttendanceService = AttendanceService;
exports.AttendanceService = AttendanceService = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.AttendanceRepo)),
    __metadata("design:paramtypes", [attendance_repo_1.AttendanceRepo])
], AttendanceService);
