"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Role = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const user_model_1 = require("../users/user.model");
;
const roleSchema = new mongoose_1.default.Schema({
    departmentId: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: 'Dept',
        required: true
    },
    roleName: {
        type: String,
        required: true
    }
});
roleSchema.pre('findOneAndDelete', async function (next) {
    //   const desig = await this.model.findOne(this.getFilter());
    //   if (desig) await userModel.deleteMany({ designationId: desig._id });
    const filter = this.getFilter();
    const depId = filter._id;
    const users = await user_model_1.userModel.find({ departmentIdId: depId });
    for (const user of users) {
        await user.deleteOne();
    }
    next();
});
exports.Role = mongoose_1.default.model('Role', roleSchema);
