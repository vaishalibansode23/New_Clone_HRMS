"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Documentation = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const documentationSchema = new mongoose_1.default.Schema({
    adharCard: {
        type: String,
        required: true
    },
    panCard: {
        type: String,
        required: true,
    },
    bankBook: {
        type: String,
        required: true
    },
    bankAccNo: {
        type: String,
        required: true
    },
    bankIfscNo: {
        type: String,
        required: true
    },
    xStandardMarksheet: {
        type: String,
        required: true
    },
    xiiStandardMarksheet: {
        type: String,
        required: true
    },
    degree: {
        type: String,
        required: true
    },
    experinceLetter: {
        type: String
    },
    photo: {
        type: String,
        required: true
    }
});
exports.Documentation = mongoose_1.default.model('Documentation', documentationSchema);
