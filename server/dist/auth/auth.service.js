"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const inversify_1 = require("inversify");
const type_inversify_1 = require("../inversify/type.inversify");
const auth_repo_1 = require("./auth.repo");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_model_1 = require("../users/user.model");
const mailer_config_1 = require("../utils/mailer.config");
const blacklistRefreshTokenModel_1 = require("./blacklistRefreshTokenModel");
let AuthService = class AuthService {
    constructor(authRepo) {
        this.authRepo = authRepo;
        this.newAccessToken = async (refreshToken) => {
            try {
                console.log("hi hello");
                const isblacklistedReshToken = await blacklistRefreshTokenModel_1.RefreshTokenModel.findOne({ refreshToken });
                console.log("hi hello1");
                if (!isblacklistedReshToken) {
                    const payload = await jsonwebtoken_1.default.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
                    const user = await user_model_1.userModel.findById(payload._id);
                    if (!user) {
                        return { status: 401, message: "Invalid refresh token" };
                    }
                    const newAccessToken = await jsonwebtoken_1.default.sign({ _id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "9h" });
                    return { status: 200, message: 'Success', token: newAccessToken };
                }
                else {
                    return { status: 401, message: 'Refresh Token is blacklisted please login again' };
                }
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
        this.login = async (email, password) => {
            return await this.authRepo.login(email, password);
        };
    }
    //Todo : Service for SendOTP
    async sendOTP(emailAddress) {
        console.log("inside service layer");
        const result = await this.authRepo.sendOtp(emailAddress);
        if ((result === null || result === void 0 ? void 0 : result.status) == 200) {
            // console.log(result.status);
            // console.log(emailAddress);
            const subject = "Complete Your Profile";
            const html = `<p>Your OTP is: ${result.otp}. It is valid for 10 minutes.</b></p>`;
            await (0, mailer_config_1.sendMail)(emailAddress, subject, html);
            return { message: "Otp sent succesfully" };
        }
        return result;
    }
    //Todo : Service for VerifyOTP
    async verifyOTP(emailAddress, otp) {
        const result = await this.authRepo.verifyOtp(emailAddress, otp);
        return result;
    }
    //Todo : Service for ResetPassword
    async resetPassword(emailAddress, otp, newPassword) {
        const result = await this.authRepo.resetPassword(emailAddress, otp, newPassword);
        return result;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.AuthRepo)),
    __metadata("design:paramtypes", [auth_repo_1.AuthRepo])
], AuthService);
