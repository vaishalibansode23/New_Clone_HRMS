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
exports.UserService = void 0;
const inversify_1 = require("inversify");
const type_inversify_1 = require("../inversify/type.inversify");
const user_repo_1 = require("./user.repo");
const mailer_config_1 = require("../utils/mailer.config");
const calendar_repo_1 = require("../calendar/calendar.repo");
// @injectable()
// export class UserService{
//     constructor(@inject(TYPES.UserRepo) private userRepo: UserRepo,
//                 @inject(TYPES.CalendarRepo) private calendarRepo: CalendarRepo){}
let UserService = class UserService {
    constructor(userRepo, calendarRepo) {
        this.userRepo = userRepo;
        this.calendarRepo = calendarRepo;
        this.getAllEmployees = async (query) => {
            return await this.userRepo.getAllEmployees(query);
        };
        this.createNewAdmin = async (firstName, email, role) => {
            const generatedPassword = Math.random().toString(36).slice(-8);
            const newAdmin = await this.userRepo.createNewAdmin(firstName, email, generatedPassword, role);
            if (newAdmin.status === 201) {
                //* Send mail to New Admin EmailID
                const subject = 'Your Admin login Password';
                const html = `<p>Welcome ${firstName} Login as 'Admin' with your 
              emailId <b>${email}</b> and Your temporary admin login password is: <b>${generatedPassword}</b></p>`;
                await (0, mailer_config_1.sendMail)(email, subject, html);
            }
            return newAdmin;
        };
        this.changePassword = async (userId, oldPassword, newPassword) => {
            return await this.userRepo.changePassword(userId, oldPassword, newPassword);
        };
        this.updateShift = async (shiftRequestId, shiftStatus, shiftTime, shiftName) => {
            return await this.userRepo.updateShift(shiftRequestId, shiftStatus, shiftTime, shiftName);
        };
    }
    //TODO: Service for create User
    async createUser(data, req) {
        const generatedPassword = Math.random().toString(36).slice(-8);
        const result = await this.userRepo.createUser(data, req, generatedPassword);
        const { email, firstName, lastName, dob } = data;
        if (result.status === 201) {
            //* Send mail to HR
            const subject = 'Complete Your Profile';
            const html = `<p>Welcome ${firstName}! Please complete your profile. Login with your 
              email and Your temporary password is: <b>${generatedPassword}</b></p>`;
            await (0, mailer_config_1.sendMail)(email, subject, html);
            //*Add BirthDay To Calendar
            const addBirthDay = await this.calendarRepo.addBirthDay(result.id, `${firstName} ${lastName}`, dob);
        }
        return result;
    }
    //  TODO: Get all RM
    async getAllReportingManager() {
        const result = await this.userRepo.getAllReportingManager();
        return result;
    }
    //TODO: Get all employee
    async getAllEmp() {
        const result = await this.userRepo.getAllEmp();
        return result;
    }
    //TODO: Get by id
    async getEmpById(empId) {
        const result = await this.userRepo.getEmpById(empId);
        return result;
    }
    //TODO: Emp delete by id
    async empDeleteById(empId) {
        const result = await this.userRepo.empDeleteById(empId);
        return result;
    }
    //TODO: Update employee
    async updateEmployee(empId, req) {
        const result = await this.userRepo.updateEmployee(empId, req);
        return result;
    }
    //TODO: Service for HR creation
    async createHr(email) {
        const generatedPassword = Math.random().toString(36).slice(-8);
        const result = await this.userRepo.createHr(email, generatedPassword);
        if (result.status === 201) {
            //* Send mail to HR
            const subject = 'Complete Your HR Profile';
            const html = `<p>Welcome! Please complete your HR profile. Login with your email and Your temporary password is: <b>${generatedPassword}</b></p>`;
            await (0, mailer_config_1.sendMail)(email, subject, html);
        }
        return Object.assign({ email, password: generatedPassword }, result);
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.UserRepo)),
    __param(1, (0, inversify_1.inject)(type_inversify_1.TYPES.CalendarRepo)),
    __metadata("design:paramtypes", [user_repo_1.UserRepo,
        calendar_repo_1.CalendarRepo])
], UserService);
