"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Birthday = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const birthdaySchema = new mongoose_1.default.Schema({
    empId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User",
    },
    name: String,
    birthDate: Date
});
exports.Birthday = mongoose_1.default.model('Birthday', birthdaySchema);
