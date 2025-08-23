"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Shift = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const user_model_1 = require("../users/user.model");
const shiftSchema = new mongoose_1.default.Schema({
    shiftName: {
        type: String,
        enum: ['General', 'Morning', 'Evening', 'Night'],
        default: 'General',
        required: true,
        unique: true,
    },
    fromTime: {
        type: String,
        default: '09:00 AM',
        required: true,
    },
    toTime: {
        type: String,
        default: '06:00 AM',
        required: true,
    }
});
// Create a compound index
shiftSchema.index({ fromTime: 1, toTime: 1 }, { unique: true });
shiftSchema.pre('findOneAndDelete', async function (next) {
    const shift = await this.model.findOne(this.getFilter());
    if (shift && shift.employee) {
        await user_model_1.userModel.deleteMany({ _id: shift.employee });
    }
    next();
});
exports.Shift = mongoose_1.default.model('Shift', shiftSchema);
