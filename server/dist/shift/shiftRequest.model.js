"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.shiftRequestModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const ShiftRequestSchema = new mongoose_1.default.Schema({
    empId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'userModel',
        required: true
    },
    empName: {
        type: String,
        required: true
    },
    deptName: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        required: true
    },
    oldShift: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        required: true
    },
    newShift: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending'
    },
    description: {
        type: String,
        required: true
    }
});
exports.shiftRequestModel = mongoose_1.default.model('shiftRequestModel', ShiftRequestSchema);
