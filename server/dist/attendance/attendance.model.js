"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.attendanceModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const attendanceSchema = new mongoose_1.default.Schema({
    empId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User",
    },
    date: { type: String }, // "YYYY-MM-DD"
    checkIn: { type: Date },
    checkOut: { type: Date },
    punctuality: {
        type: String,
        enum: ["On Time", "Late", "Early", "-"],
        default: "-",
    },
    status: {
        type: String,
        enum: ["Full Day", "Half Day", "Leave", "Absent"],
        default: "Absent",
    },
});
exports.attendanceModel = mongoose_1.default.model("Attendancse", attendanceSchema);
