"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_model_1 = require("../users/user.model");
const blacklistAccessTokenModel_1 = require("../auth/blacklistAccessTokenModel");
dotenv_1.default.config();
const authMiddleware = async (req, res, next) => {
    var _a;
    let token;
    const authHeader = req.header("Authorization");
    if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.split(" ")[1];
    }
    if (!token && ((_a = req.cookies) === null || _a === void 0 ? void 0 : _a.token)) {
        token = req.cookies.token;
    }
    if (!token) {
        return res.status(401).json({ message: "Authorization token is required" });
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        if (!decoded || !decoded._id) {
            return res.status(401).json({ message: "Invalid or expired token" });
        }
        const isblacklisted = await blacklistAccessTokenModel_1.blacklistModel.findOne({ token });
        console.log(isblacklisted);
        if (isblacklisted) {
            return res.status(401).json({ message: "token is blacklisted please login in again" });
        }
        const user = await user_model_1.userModel.findById(decoded._id);
        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }
        req.user = user;
        req.token = token;
        next();
    }
    catch (error) {
        return res.status(401).json({ message: "Invalid token", error });
    }
};
exports.authMiddleware = authMiddleware;
