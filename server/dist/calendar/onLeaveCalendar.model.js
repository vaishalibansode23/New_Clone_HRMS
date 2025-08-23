"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OnLeave = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const onLeaveSchema = new mongoose_1.default.Schema({
    empId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User"
    },
    name: {
        type: String
    },
    fromDate: {
        type: Date
    },
    toDate: {
        type: Date
    }
});
exports.OnLeave = mongoose_1.default.model('OnLeave', onLeaveSchema);
