"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Shift = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const shiftSchema = new mongoose_1.default.Schema({
    shiftName: {
        type: String,
        default: 'General',
        required: true,
    },
    time: {
        type: String,
        default: '9 to 6',
        required: true
    }
});
exports.Shift = mongoose_1.default.model('Shift', shiftSchema);
