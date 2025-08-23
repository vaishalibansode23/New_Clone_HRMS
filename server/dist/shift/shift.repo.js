"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShiftRepo = void 0;
const inversify_1 = require("inversify");
const shift_model_1 = require("../shift/shift.model");
const pagination_utils_1 = require("../utils/pagination.utils");
//import { shiftRequestModel } from "./shiftRequest.model";
const shiftRequest_model_1 = require("../shift/shiftRequest.model");
let ShiftRepo = class ShiftRepo {
    constructor() {
        this.doShiftRequest = async (empId, deptName, empName, oldShift, newShift, description) => {
            try {
                console.log("Inside repo layer");
                const newShiftRequest = new shiftRequest_model_1.shiftRequestModel({
                    empId,
                    empName,
                    deptName,
                    oldShift,
                    newShift,
                    description
                });
                console.log("hello1");
                const data = await newShiftRequest.save();
                console.log("hello2");
                return { statusCode: 200, message: 'Successfully applied for shift change request', data: data };
            }
            catch (error) {
                return { statusCode: 500, message: 'Internal Server Error' };
            }
        };
        this.createShift = async (shiftName, fromTime, toTime) => {
            try {
                const shiftOne = new shift_model_1.Shift({
                    shiftName,
                    fromTime,
                    toTime
                });
                await shiftOne.save();
                return { code: 201, message: 'Success', data: shiftOne };
            }
            catch (error) {
                return { code: 500, message: 'Internal Server Error', error };
            }
        };
        this.gelAllShift = async (query) => {
            try {
                const paginatedData = await (0, pagination_utils_1.queryBuilder)(shift_model_1.Shift, query, {
                    searchFields: ["shiftName"],
                    sort: query.sort,
                    allowedSortFields: ["shiftName"],
                    defaultSort: "shiftName",
                    page: Number(query.page),
                    limit: Number(query.limit),
                });
                return { data: paginatedData.data, meta: paginatedData.meta };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error", error };
            }
        };
        this.getOneShift = async (shiftId) => {
            try {
                const shift = await shift_model_1.Shift.findById({ _id: shiftId });
                if (shift) {
                    return { code: 200, data: shift };
                }
                return { code: 404, message: 'Shift not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.updateShift = async (shiftId, fromTime, toTime) => {
            try {
                console.log("Hello Repo layer");
                //   if (!mongoose.Types.ObjectId.isValid(shiftId)) {
                //   return { code: 400, message: 'Invalid Shift ID', data: null };
                // }
                const updatedData = await shift_model_1.Shift.findByIdAndUpdate(shiftId, { fromTime: fromTime, toTime: toTime }, { new: true });
                console.log("Is error here 2");
                if (updatedData) {
                    return { code: 204, message: 'updated Successfully', data: updatedData };
                }
                return { code: 404, message: 'Shift not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error", error: error };
            }
        };
        this.deleteShift = async (shiftId) => {
            try {
                const deletedShift = await shift_model_1.Shift.findByIdAndDelete({ _id: shiftId });
                if (deletedShift) {
                    return { code: 204, message: 'deleted Successfully', data: deletedShift };
                }
                return { code: 404, message: 'Shift not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
    }
};
exports.ShiftRepo = ShiftRepo;
exports.ShiftRepo = ShiftRepo = __decorate([
    (0, inversify_1.injectable)()
], ShiftRepo);
