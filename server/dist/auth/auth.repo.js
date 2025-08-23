"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRepo = void 0;
const inversify_1 = require("inversify");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_model_1 = require("../users/user.model");
const otp_util_1 = require("../utils/otp.util");
let AuthRepo = class AuthRepo {
    constructor() {
        this.login = async (email, password) => {
            try {
                const existingEmail = await user_model_1.userModel.findOne({ email: email });
                if (!existingEmail) {
                    return { status: 404, message: "User Not Found" };
                }
                const isMatched = await bcryptjs_1.default.compare(password, existingEmail.password);
                if (!isMatched) {
                    return { status: 401, message: "Incorrect password" };
                }
                const accessToken = jsonwebtoken_1.default.sign({ _id: existingEmail._id, role: existingEmail.role }, process.env.JWT_SECRET, { expiresIn: "9h" });
                const refreshToken = jsonwebtoken_1.default.sign({ _id: existingEmail._id }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "14h" });
                return { status: 200, message: "Login Successful", accessToken: accessToken, refreshToken: refreshToken, role: existingEmail.role, user: existingEmail };
            }
            catch (error) {
                return { status: 500, message: "Internal Server error" };
            }
        };
    }
    //TODO : Send OTP
    async sendOtp(emailAddress) {
        try {
            const userExit = await user_model_1.userModel.findOne({ email: emailAddress });
            // console.log(userExit);
            if (!userExit) {
                return { status: 404, message: "user not exist" };
            }
            const otp = (0, otp_util_1.generateOTP)();
            //console.log(otp);
            userExit.otp = otp;
            userExit.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
            console.log("hellooooooooooo1");
            await userExit.save();
            console.log("hellooooooooooo");
            return {
                status: 200,
                message: "you can change password",
                otp: otp,
                email: userExit.email,
            };
        }
        catch (error) {
            return { status: 500, message: "Internal Server error" };
        }
    }
    //TODO: Verify OTP
    async verifyOtp(emailAddress, otp) {
        try {
            const user = await user_model_1.userModel.findOne({ email: emailAddress });
            if (!user || user.otp !== otp || new Date() > user.otpExpires) {
                throw new Error("Invalid or expired OTP");
            }
            return { status: 200, message: "OTP verified successfully" };
        }
        catch (error) {
            console.log(error);
            return { status: 500, message: "Internal Server error" };
        }
    }
    //TODO: Reset Password
    async resetPassword(emailAddress, otp, newPassword) {
        try {
            const user = await user_model_1.userModel.findOne({ email: emailAddress });
            if (!user || user.otp !== otp || new Date() > user.otpExpires) {
                return { status: 404, message: "Invalid otp or password" };
            }
            console.log(user);
            user.password = await bcryptjs_1.default.hash(newPassword, 10);
            user.otp = null;
            user.otpExpires = null;
            await user.save();
            return { status: 200, message: "Password updated successfully" };
        }
        catch (error) {
            console.log(error);
            return { status: 500, message: "Internal Server error" };
        }
    }
};
exports.AuthRepo = AuthRepo;
exports.AuthRepo = AuthRepo = __decorate([
    (0, inversify_1.injectable)()
], AuthRepo);
