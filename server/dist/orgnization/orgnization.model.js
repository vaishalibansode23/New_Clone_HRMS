"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Organization = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const department_model_1 = require("../department/department.model");
const user_model_1 = require("../users/user.model");
;
const organizationSchame = new mongoose_1.default.Schema({
    organizationName: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }
}, {
    timestamps: true
});
// organizationSchame.pre('deleteOne', { document: true, query: false }, async function (next) {
//   const orgId = this._id;
//   await Dept.deleteMany({ organization: orgId });
//   next();
// });
organizationSchame.pre('deleteOne', { document: true, query: false }, async function (next) {
    const orgId = this._id;
    const departments = await department_model_1.Dept.find({ organizationId: orgId });
    for (const dept of departments) {
        await dept.deleteOne();
    }
    const users = await user_model_1.userModel.find({ organizationId: orgId });
    for (const user of users) {
        await user.deleteOne();
    }
    next();
});
exports.Organization = mongoose_1.default.model('Organization', organizationSchame);
