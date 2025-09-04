"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.leaveModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
;
const leaveSchema = new mongoose_1.default.Schema({
    userId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'userModel',
        required: true,
    },
    empId: {
        type: String,
        required: true
    },
    empName: {
        type: String,
        required: true
    },
    leaveType: {
        type: String,
        enum: ['Sick Leave', 'Casual Leave', 'Half Day'],
        required: true
    },
    date: {
        type: Date,
        default: Date.now()
    },
    day: {
        type: String,
        enum: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        required: true
    },
    fromDate: {
        type: Date,
        required: true
    },
    toDate: {
        type: Date,
        required: true
    },
    fromDayType: {
        type: String,
        enum: ["Full", "Half"],
        default: "Full"
    },
    toDayType: {
        type: String,
        enum: ["Full", "Half"],
        default: "Full"
    },
    total: {
        type: Number
    },
    reason: {
        type: String,
        required: true
    },
    currentMonthBalanceLeave: {
        type: Number,
        default: 1.5
    },
    // balanceLeaves:{
    //     type:Number,
    //     default:0
    // },
    leaveStatus: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending'
    }
});
exports.leaveModel = mongoose_1.default.model('leaveModel', leaveSchema);
