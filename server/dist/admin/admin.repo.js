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
exports.AdminRepo = void 0;
const user_model_1 = require("./../users/user.model");
const inversify_1 = require("inversify");
const admin_model_1 = require("./admin.model");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
let AdminRepo = class AdminRepo {
    //TODO : Admin signup
    async signUp(name, email, password) {
        try {
            const existingAdmin = await admin_model_1.AdminModel.findOne({ email });
            if (existingAdmin) {
                return { status: 409, message: `User Already Exist with id ${email}` };
            }
            const hashedPassword = await bcrypt_1.default.hash(password, 10);
            const newAdmin = new admin_model_1.AdminModel({
                name,
                email,
                password: hashedPassword,
            });
            const saveAdmin = await newAdmin.save();
            return { status: 201, message: "Successfully Submit", data: saveAdmin };
        }
        catch (error) {
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Admin login
    async login(email, password) {
        try {
            const existingEmail = await admin_model_1.AdminModel.findOne({ email: email });
            console.log(existingEmail + "hey");
            if (!existingEmail) {
                return { status: 404, message: "User Not Found" };
            }
            const isMatched = await bcrypt_1.default.compare(password, existingEmail.password);
            console.log(isMatched);
            if (!isMatched) {
                return { status: 401, message: "Incorrect password" };
            }
            console.log("in repo");
            const token = jsonwebtoken_1.default.sign({ _id: existingEmail._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
            console.log(token);
            return { status: 200, message: "Login Successful", token: token };
        }
        catch (error) {
            console.log(error);
            return { status: 500, message: "Internal Server error" };
        }
    }
    ;
    //TODO: Create HR
    async createHr(email, password) {
        try {
            const existingHr = await user_model_1.userModel.findOne({ email });
            if (existingHr) {
                return { status: 409, message: `User Already Exist with id ${email}` };
            }
            const hashedPassword = await bcrypt_1.default.hash(password, 10);
            //   console.log(hashedPassword);
            const newHr = new user_model_1.userModel({
                email,
                password: hashedPassword,
            });
            console.log(newHr);
            const saveHr = await newHr.save();
            //   console.log(saveHr);
            return { status: 201, message: "HR created", data: saveHr };
        }
        catch (error) {
            console.log(error);
            return { status: 500, message: "Internal Server error" };
        }
    }
};
exports.AdminRepo = AdminRepo;
exports.AdminRepo = AdminRepo = __decorate([
    (0, inversify_1.injectable)()
], AdminRepo);
