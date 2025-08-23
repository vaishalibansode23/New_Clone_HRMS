"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUser = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_model_1 = require("../users/user.model");
const registerUser = async () => {
    try {
        const hashedPassword = await bcryptjs_1.default.hash("admin123", 10);
        const admin = new user_model_1.userModel({
            firstName: "Admin",
            email: "admin123@gmail.com",
            password: hashedPassword,
            role: "Admin",
        });
        //  console.log(admin);
        const adminSave = await admin.save();
        console.log(adminSave);
    }
    catch (error) {
        console.log(error);
    }
};
exports.registerUser = registerUser;
