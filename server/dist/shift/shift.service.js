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
exports.ShiftService = void 0;
const inversify_1 = require("inversify");
const type_inversify_1 = require("../inversify/type.inversify");
const shift_repo_1 = require("./shift.repo");
let ShiftService = class ShiftService {
    constructor(shiftRepo) {
        this.shiftRepo = shiftRepo;
        this.doShiftRequest = async (empId, deptName, empName, oldShift, newShift, description) => {
            console.log("Inside Service layer");
            return await this.shiftRepo.doShiftRequest(empId, deptName, empName, oldShift, newShift, description);
        };
        this.deleteShift = async (shiftId) => {
            return await this.shiftRepo.deleteShift(shiftId);
        };
        this.updateShift = async (shiftId, fromTime, toTime) => {
            console.log("Hello service layer");
            return await this.shiftRepo.updateShift(shiftId, fromTime, toTime);
        };
        this.getOneShift = async (shiftId) => {
            return this.shiftRepo.getOneShift(shiftId);
        };
        this.gelAllShift = async (query) => {
            return this.shiftRepo.gelAllShift(query);
        };
        this.createShift = async (shiftName, fromTime, toTime) => {
            return this.shiftRepo.createShift(shiftName, fromTime, toTime);
        };
    }
};
exports.ShiftService = ShiftService;
exports.ShiftService = ShiftService = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.ShiftRepo)),
    __metadata("design:paramtypes", [shift_repo_1.ShiftRepo])
], ShiftService);
