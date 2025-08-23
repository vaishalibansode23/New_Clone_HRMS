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
exports.CalendarController = void 0;
const inversify_express_utils_1 = require("inversify-express-utils");
const type_inversify_1 = require("../inversify/type.inversify");
const calendar_service_1 = require("./calendar.service");
const inversify_1 = require("inversify");
let CalendarController = class CalendarController {
    constructor(calendarService) {
        this.calendarService = calendarService;
    }
    //TODO: Get all Holidays
    async getHoliDays(req, res) {
        try {
            const { month, year } = req.query;
            const result = await this.calendarService.getHoliDays(month, year);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Add Holiday
    async addHoliDay(req, res) {
        try {
            const { name, date, type } = req.body;
            const result = await this.calendarService.addHoliDay(name, date, type);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Delet Holiday
    async deleteHoliDay(req, res) {
        try {
            const id = req.params.id;
            const result = await this.calendarService.deleteHoliDay(id);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Update Holiday
    async updateHoliDay(req, res) {
        try {
            const id = req.params.id;
            const result = await this.calendarService.updateHoliDay(id, req);
            res.status(result.status).json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Get Birtdays
    async getBirthDays(req, res) {
        try {
            const { month } = req.query;
            const result = await this.calendarService.getBirthDays(month);
            res.status(result.status).json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
};
exports.CalendarController = CalendarController;
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getholiday"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CalendarController.prototype, "getHoliDays", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/addholiday"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CalendarController.prototype, "addHoliDay", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)("/deleteholiday/:id"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CalendarController.prototype, "deleteHoliDay", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)("/updateholiday/:id"),
    __param(0, (0, inversify_express_utils_1.request)()),
    __param(1, (0, inversify_express_utils_1.response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CalendarController.prototype, "updateHoliDay", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getbirthday"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CalendarController.prototype, "getBirthDays", null);
exports.CalendarController = CalendarController = __decorate([
    (0, inversify_express_utils_1.controller)("/api/calendar"),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.CalendarService)),
    __metadata("design:paramtypes", [calendar_service_1.CalendarService])
], CalendarController);
