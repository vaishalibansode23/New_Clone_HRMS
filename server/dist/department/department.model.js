"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dept = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const designation_model_1 = require("../designation/designation.model");
const user_model_1 = require("../users/user.model");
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
}, { timestamps: true });
deptSchema.pre('deleteOne', { document: true, query: false }, async function (next) {
    const depId = this._id;
    await designation_model_1.Role.deleteMany({ departmentId: depId });
    const users = await user_model_1.userModel.find({ departmentIdId: depId });
    for (const user of users) {
        await user.deleteOne();
    }
    next();
});
exports.Dept = mongoose_1.default.model('Dept', deptSchema);
