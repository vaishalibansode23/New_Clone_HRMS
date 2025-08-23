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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const inversify_1 = require("inversify");
const inversify_express_utils_1 = require("inversify-express-utils");
const type_inversify_1 = require("../inversify/type.inversify");
const auth_service_1 = require("./auth.service");
const auth_middleware_1 = require("../middleware/auth.middleware");
const blacklistAccessTokenModel_1 = require("./blacklistAccessTokenModel");
const blacklistRefreshTokenModel_1 = require("./blacklistRefreshTokenModel");
let AuthController = class AuthController {
    constructor(authService) {
        this.authService = authService;
    }
    //todo:Login User
    async login(req, res) {
        var _a;
        try {
            const { email, password } = req.body;
            console.log(email, password);
            const user = await this.authService.login(email, password);
            const accessToken = user.accessToken;
            const refreshToken = user.refreshToken;
            res.cookie("refreshToken", refreshToken, {
                httpOnly: true,
                secure: /*process.env.NODE_ENV === "production"*/ false,
                //sameSite: "Strict",
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            });
            //  const jwtAccessToken=`${user.accessToken}`;
            //   res.cookie("token", jwtAccessToken, {
            //   httpOnly: true,
            //   secure: false,
            //   //sameSite: "Lax",
            //   maxAge: 24 * 60 * 60 * 1000
            //     });
            // console.log(jwtAccessToken);
            console.log(user);
            console.log(user.role);
            const Id = (_a = user.user) === null || _a === void 0 ? void 0 : _a._id;
            console.log("is mongodbId", Id);
            if (user.role === 'Admin') {
                return res.render("adminDashboard", {
                    adminId: Id,
                });
            }
            else if (user.role == 'Reporting-Manager') {
                return res.render("socketTest", {
                    adminId: Id,
                });
            }
            return res
                .status(user.status)
                .json({ message: user.message, accessToken: user.accessToken, refreshToken: user.refreshToken, role: user.role, data: user.user, isAuthenticated: true });
        }
        catch (error) {
            console.log(error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    async loginPage(req, res) {
        res.render("loginForm", (err, html) => {
            if (err) {
                console.error(err);
                res.status(500).send("View rendering error");
            }
            else {
                res.send(html);
            }
        });
    }
    //todo:Refresh Token
    async refreshToken(req, res) {
        // const refreshToken = req.cookies.refreshToken;
        // Get the refresh token from cookies or request body
        const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
        console.log(refreshToken, "  refresh token");
        try {
            if (!refreshToken) {
                return res.status(401).json({ message: "Refresh token missing" });
            }
            const newAccessToken = await this.authService.newAccessToken(refreshToken);
            res.status(newAccessToken.status).json({ message: newAccessToken.message, accessToken: newAccessToken.token });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Logout User
    async logout(req, res) {
        try {
            console.log(req.user);
            const blacklistToken = new blacklistAccessTokenModel_1.blacklistModel({
                accessToken: req.token
            });
            await blacklistToken.save();
            const RefreshToken = new blacklistRefreshTokenModel_1.RefreshTokenModel({
                refreshToken: req.cookies.refreshToken,
                userId: req.user._id
            });
            await RefreshToken.save();
            // Clear the refresh token cookie
            res.clearCookie("refreshToken");
            res.clearCookie("accessToken");
            console.log("logout successfully");
            await req.user.save();
            res.status(200).json({ message: "Logout Successfully" });
        }
        catch (error) {
            res.status(500).json({ message: "Internal server Error", error });
        }
    }
    //Todo : SendOTP Controller
    async sendOTPController(req, res) {
        try {
            const { email } = req.body;
            console.log("email", email);
            const message = await this.authService.sendOTP(email);
            res.json({ message });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    //Todo : VerifyOTP Controller
    async verifyOTPController(req, res) {
        try {
            const { email, otp } = req.body;
            const message = await this.authService.verifyOTP(email, otp);
            res.json({ message });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    //Todo : ResetPassword Controller
    async resetPasswordController(req, res) {
        try {
            const { email, otp, password } = req.body;
            const message = await this.authService.resetPassword(email, otp, password);
            res.status(message.status).json({ message: message.message });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, inversify_express_utils_1.httpPost)("/login"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/login"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "loginPage", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/refresh-token"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refreshToken", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/logout", auth_middleware_1.authMiddleware),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/send-otp" /* ,authMiddleware*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "sendOTPController", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/verify-otp" /*, authMiddleware*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "verifyOTPController", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/reset-password" /*, authMiddleware*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "resetPasswordController", null);
exports.AuthController = AuthController = __decorate([
    (0, inversify_express_utils_1.controller)('/api/auth'),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.AuthService)),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
