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
exports.AdminService = void 0;
const inversify_1 = require("inversify");
const admin_repo_1 = require("./admin.repo");
const type_inversify_1 = require("../inversify/type.inversify");
const mailer_config_1 = require("../utils/mailer.config");
let AdminService = class AdminService {
    constructor(adminRepo) {
        this.adminRepo = adminRepo;
    }
    //TODO: Service for Admin signup
    async signUp(name, email, password) {
        const result = await this.adminRepo.signUp(name, email, password);
        return result;
    }
    //TODO: Service for Admin login
    async login(email, password) {
        return await this.adminRepo.login(email, password);
    }
    //TODO: Service for HR creation
    async createHr(email) {
        const generatedPassword = Math.random().toString(36).slice(-8);
        const result = await this.adminRepo.createHr(email, generatedPassword);
        if (result.status === 201) {
            //* Send mail to HR
            const subject = 'Complete Your HR Profile';
            const html = `<p>Welcome! Please complete your HR profile. Login with your email and Your temporary password is: <b>${generatedPassword}</b></p>`;
            await (0, mailer_config_1.sendMail)(email, subject, html);
        }
        return Object.assign({ email, password: generatedPassword }, result);
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.AdminRepo)),
    __metadata("design:paramtypes", [admin_repo_1.AdminRepo])
], AdminService);
