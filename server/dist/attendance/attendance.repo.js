"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceRepo = void 0;
const inversify_1 = require("inversify");
const attendance_model_1 = require("./attendance.model");
const moment_1 = __importDefault(require("moment"));
let AttendanceRepo = class AttendanceRepo {
    //TODO: Get attendance
    async getAttendance(id, month, year, type = "monthly", week) {
        try {
            const attendance = await attendance_model_1.attendanceModel
                .find()
                .populate({
                path: "empId",
                select: "empId firstName lastName ",
                model: "User",
            })
                .exec();
            const today = (0, moment_1.default)().startOf("day");
            const filterMonth = month || today.format("MM");
            const filterYear = year || today.format("YYYY");
            const filterId = id || null;
            console.log(`id is ${filterId}, ${filterMonth}`);
            let filtered = attendance;
            if (!id) {
                filtered = attendance;
                console.log("in not provided id section");
            }
            else if (id && month) {
                console.log("in id and month provided section");
                filtered = attendance.filter((entry) => {
                    var _a;
                    const entryDate = (0, moment_1.default)(entry.date).startOf("day");
                    return ((typeof entry.empId === "object" &&
                        entry.empId !== null &&
                        "id" in entry.empId
                        ? entry.empId.id === filterId
                        : ((_a = entry.empId) === null || _a === void 0 ? void 0 : _a.toString()) === filterId) &&
                        entryDate.format("MM") === filterMonth);
                });
                //  console.log(filtered);
            }
            else if (id && week) {
                console.log(`in id and week provided section ${week}`);
                const filterWeek = Number(week);
                //console.log(year);
                const filterWeekYear = year || today.format("YYYY");
                //console.log(filterWeekYear);
                filtered = attendance.filter((entry) => {
                    var _a;
                    const entryDate = (0, moment_1.default)(entry.date).startOf("day");
                    //console.log(entryDate.isoWeek());
                    return ((typeof entry.empId === "object" &&
                        entry.empId !== null &&
                        "id" in entry.empId
                        ? entry.empId.id === filterId
                        : ((_a = entry.empId) === null || _a === void 0 ? void 0 : _a.toString()) === filterId) &&
                        entryDate.isoWeek() === filterWeek &&
                        entryDate.format("YYYY") === String(filterWeekYear));
                });
            }
            else if (id) {
                console.log(`in ${id} provided section`);
                filtered = attendance.filter((entry) => {
                    var _a;
                    const entryDate = (0, moment_1.default)(entry.date).format("YYYY-MM-DD");
                    console.log(entryDate);
                    return ((typeof entry.empId === "object" &&
                        entry.empId !== null &&
                        "id" in entry.empId
                        ? entry.empId.id === filterId
                        : ((_a = entry.empId) === null || _a === void 0 ? void 0 : _a.toString()) === filterId) &&
                        entryDate === today.format("YYYY-MM-DD"));
                });
                console.log(`filterd data is ${filtered}`);
            }
            const formattedRecords = filtered.map((record) => (Object.assign(Object.assign({}, record.toObject()), { date: (0, moment_1.default)(record.date).format("DD-MM-YY") })));
            console.log(`formated data id ${formattedRecords}`);
            return {
                message: "Attendance report fetched successfully!",
                records: formattedRecords,
            };
        }
        catch (error) {
            console.log(error);
        }
    }
    //TODO: CheckIn for employee
    async checkIn(id) {
        try {
            const today = new Date().toISOString().split("T")[0];
            //  console.log(today);
            const existing = await attendance_model_1.attendanceModel.findOne({
                empId: id,
                date: today,
            });
            //   console.log(existing);
            if (existing === null || existing === void 0 ? void 0 : existing.checkIn) {
                return { status: 400, message: "Already checked in" };
            }
            const now = new Date();
            const punctuality = now.getHours() > 9 ? "Late" : "On Time";
            const record = existing || new attendance_model_1.attendanceModel({ empId: id, date: today });
            record.checkIn = now;
            record.punctuality = punctuality;
            await record.save();
            return { status: 201, message: "Checked in" /* checkIn: now */ };
        }
        catch (error) {
            console.log(error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: CheckOut for employee
    async checkOut(id) {
        try {
            const today = new Date().toISOString().split("T")[0];
            const record = await attendance_model_1.attendanceModel.findOne({ empId: id, date: today });
            if (!(record === null || record === void 0 ? void 0 : record.checkIn)) {
                return { status: 400, message: "Check-in required first" };
            }
            if (record.checkOut) {
                return { status: 400, message: "Already checked out" };
            }
            const now = new Date();
            record.checkOut = now;
            const workedHours = (now.getTime() - new Date(record.checkIn).getTime()) / (1000 * 60 * 60);
            record.status =
                workedHours >= 8
                    ? "Full Day"
                    : workedHours >= 4
                        ? "Half Day"
                        : "Absent";
            await record.save();
            return {
                status: 201,
                message: "Checked out",
                checkOut: now,
                workedHours,
            };
        }
        catch (error) {
            return { status: 500, message: "Internal Server Error" };
        }
    }
};
exports.AttendanceRepo = AttendanceRepo;
exports.AttendanceRepo = AttendanceRepo = __decorate([
    (0, inversify_1.injectable)()
], AttendanceRepo);
