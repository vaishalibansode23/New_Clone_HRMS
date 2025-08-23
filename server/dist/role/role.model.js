"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Role = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
;
const roleSchema = new mongoose_1.default.Schema({
    deptId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'Dept',
        required: true
    },
    roleName: {
        type: String,
        required: true
    }
});
exports.Role = mongoose_1.default.model('Role', roleSchema);
