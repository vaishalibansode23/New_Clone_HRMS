"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CalendarRepo = void 0;
const inversify_1 = require("inversify");
const holiDayCalendar_model_1 = require("./holiDayCalendar.model");
const birthDayCalendar_model_1 = require("./birthDayCalendar.model");
let CalendarRepo = class CalendarRepo {
    //TODO: Get all Holidays
    async getHoliDays(start, end) {
        try {
            const holidays = await holiDayCalendar_model_1.Holiday.find({ date: { $gte: start, $lte: end } });
            //console.log(holidays);
            if (!holidays || holidays.length === 0) {
                return { status: 404, message: "No records" };
            }
            return {
                status: 200,
                message: "Record fetch successfully",
                data: holidays,
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Add Holiday
    async addHoliDay(name, date, type) {
        try {
            const newHoliday = new holiDayCalendar_model_1.Holiday({
                name: name,
                date: date,
                type: type,
            });
            const saveHoliday = await newHoliday.save();
            return {
                status: 201,
                message: "Holiday save successfully",
                data: saveHoliday,
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Delete HoliDay
    async deleteHoliDay(id) {
        try {
            const deleteHoliday = await holiDayCalendar_model_1.Holiday.findByIdAndDelete(id);
            return {
                status: 200,
                message: "Holiday delete successfully",
                data: deleteHoliday,
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Update Holiday
    async updateHoliDay(id, req) {
        try {
            // const holidayExist = await Holiday.findById({_id: id});
            // console.log(holidayExist+" hiiiiiiiiiiiiiiii");
            // if(!holidayExist){
            //   return {status: 404, message: "ID not found"}
            // }
            const updateHoliday = await holiDayCalendar_model_1.Holiday.findByIdAndUpdate(id, { $set: req.body }, { new: true });
            if (!updateHoliday) {
                return { status: 404, message: "ID not found" };
            }
            return { status: 200, message: "Holiday update successfully", data: updateHoliday };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Get Birthdays
    async getBirthDays(month) {
        try {
            const allBirthday = await birthDayCalendar_model_1.Birthday.find();
            //  console.log(allBirthday);
            const filtered = allBirthday.filter((b) => b.birthDate && (new Date(b.birthDate).getMonth() + 1 === parseInt(month)));
            if (!allBirthday || allBirthday.length === 0 || filtered.length === 0) {
                return { status: 404, message: "No records" };
            }
            return {
                status: 200,
                message: "Record fetch successfully",
                data: filtered
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Add Birthday
    async addBirthDay(empId, name, birthDate) {
        try {
            const newBirthday = new birthDayCalendar_model_1.Birthday({
                empId: empId,
                name: name,
                birthDate: birthDate
            });
            const saveBirthday = await newBirthday.save();
            return { status: 201, message: "Birthday date save successfully", data: saveBirthday };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
};
exports.CalendarRepo = CalendarRepo;
exports.CalendarRepo = CalendarRepo = __decorate([
    (0, inversify_1.injectable)()
], CalendarRepo);
