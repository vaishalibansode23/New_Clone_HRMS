"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Holiday = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const holidaySchema = new mongoose_1.default.Schema({
    name: String,
    date: Date,
    type: { type: String, default: 'Festival' }
});
exports.Holiday = mongoose_1.default.model('Holiday', holidaySchema);
