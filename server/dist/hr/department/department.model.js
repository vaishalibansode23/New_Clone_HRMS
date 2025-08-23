"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dept = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const deptSchema = new mongoose_1.default.Schema({
    organizationId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'Organization',
        required: true
    },
    deptType: {
        type: String,
        enum: ['Technical', 'Non Technical'],
        required: true
    },
    deptName: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
exports.Dept = mongoose_1.default.model('Dept', deptSchema);
