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
exports.AttendanceController = void 0;
const inversify_1 = require("inversify");
const inversify_express_utils_1 = require("inversify-express-utils");
const type_inversify_1 = require("../inversify/type.inversify");
const attendance_service_1 = require("./attendance.service");
let AttendanceController = class AttendanceController {
    constructor(attendanceService) {
        this.attendanceService = attendanceService;
    }
    //TODO: Get attendance
    async getAttendance(req, res) {
        try {
            const { id, month, year, type, week } = req.query;
            const result = await this.attendanceService.getAttendance(id ? String(id) : undefined, month ? String(month) : undefined, year ? String(year) : undefined, type === "weekly" || type === "monthly" ? type : undefined, week ? Number(week) : undefined);
            res.status(200).json({
                message: result.message,
                records: result.records,
            });
        }
        catch (error) {
            console.log(error);
            res.status(500).json({ error: error });
        }
    }
    //TODO: CheckIn for employee
    async checkIn(req, res) {
        try {
            const { id } = req.body;
            const result = await this.attendanceService.checkIn(id);
            return res.status(result.status).json({ message: result.message });
        }
        catch (error) {
            console.log(error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: CheckOut for employee
    async checkOut(req, res) {
        try {
            const { id } = req.body;
            const result = await this.attendanceService.checkOut(id);
            return res.status(result.status).json({ message: result.message });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
};
exports.AttendanceController = AttendanceController;
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getall"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "getAttendance", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/checkin"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "checkIn", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/checkout"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AttendanceController.prototype, "checkOut", null);
exports.AttendanceController = AttendanceController = __decorate([
    (0, inversify_express_utils_1.controller)("/api/attendance"),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.AttendanceService)),
    __metadata("design:paramtypes", [attendance_service_1.AttendanceService])
], AttendanceController);
