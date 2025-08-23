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
exports.UserController = void 0;
const inversify_1 = require("inversify");
const inversify_express_utils_1 = require("inversify-express-utils");
const type_inversify_1 = require("../inversify/type.inversify");
const user_service_1 = require("./user.service");
const multer_config_1 = require("../config/multer.config");
const auth_middleware_1 = require("../middleware/auth.middleware");
const roleWiseAuthrization_middleware_1 = require("../middleware/roleWiseAuthrization.middleware");
const user_model_1 = require("./user.model");
const notification_model_1 = require("../nottification/notification.model");
const team_model_1 = require("../team/team.model");
let UserController = class UserController {
    constructor(userService) {
        this.userService = userService;
    }
    // @httpGet("/test-socket")
    // getDahsboard(req: Request, res: Response) {
    //   res.render("socketTest");
    // }
    //TODO: Create employee
    async createUser(req, res) {
        var _a, _b;
        try {
            const result = await this.userService.createUser(req.body, req);
            // Get socket and adminSocket map
            const io = req.app.get("io");
            const adminSockets = req.app.get("adminSockets");
            // Fetch the employee by id to get the name of employee
            const employee = await user_model_1.userModel.findById(result.id);
            if (!employee) {
                return res.status(404).json({ message: "Employee not found" });
            }
            console.log(employee);
            console.log(employee.firstName);
            console.log((_a = result.data) === null || _a === void 0 ? void 0 : _a.firstName, "kkkkkk");
            const message = `${(_b = result.data) === null || _b === void 0 ? void 0 : _b.firstName} has resgistered as new active ${employee.role}`;
            // ------------------------
            // Notify All Admins (role: 'admin')
            // ------------------------
            const admins = await user_model_1.userModel.find({ role: "Admin" }).select("_id");
            for (const admin of admins) {
                const adminId = admin._id.toString();
                const adminSocketId = adminSockets.get(adminId);
                if (adminSocketId) {
                    io.to(adminSocketId).emit("leave-applied", { message });
                    console.log(message, "admin get nottification");
                }
                else {
                    await notification_model_1.Notification.create({
                        recipient: adminId,
                        name: employee.firstName,
                        message,
                        createdAt: new Date(),
                    });
                }
            }
            // ------------------------
            // Notify All AdminHrs (role: 'Admin-Hr')
            // ------------------------
            const adminHrs = await user_model_1.userModel.find({ role: "Admin-Hr" }).select("_id");
            for (const adminHr of adminHrs) {
                const adminHrId = adminHr._id.toString();
                const adminHrSocketId = adminSockets.get(adminHrId);
                if (adminHrSocketId) {
                    io.to(adminHrSocketId).emit("leave-applied", { message });
                    console.log(message, "Admin-Hr get nottification");
                }
                else {
                    await notification_model_1.Notification.create({
                        recipient: adminHrId,
                        name: employee.firstName,
                        message,
                        createdAt: new Date(),
                    });
                }
            }
            // ------------------------
            // Notify All AdminHrs (role: 'Jr-Hr')
            // ------------------------
            const jrHrs = await user_model_1.userModel.find({ role: "Jr-Hr" }).select("_id");
            for (const jrHr of jrHrs) {
                const jrHrId = jrHr._id.toString();
                const jrHrSocketId = adminSockets.get(jrHrId);
                if (jrHrSocketId) {
                    io.to(jrHrSocketId).emit("leave-applied", { message });
                    console.log(message, "jrHr get nottification");
                }
                else {
                    await notification_model_1.Notification.create({
                        recipient: jrHrId,
                        name: employee.firstName,
                        message,
                        createdAt: new Date(),
                    });
                }
            }
            return res.status(result.status).json({ message: result.message });
        }
        catch (error) {
            console.log(error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Get all employee
    async getAllEmp(req, res) {
        try {
            const result = await this.userService.getAllEmp();
            return res.status(result.status).json({ message: result.message, data: result.data });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Get by id
    async getEmpById(req, res) {
        try {
            const { empId } = req.params;
            console.log(empId);
            const result = await this.userService.getEmpById(empId);
            return res.status(result.status).json({ message: result.message, data: result.data });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Emp delete by id
    async empDeleteById(req, res) {
        try {
            const { empId } = req.params;
            const result = await this.userService.empDeleteById(empId);
            return res.status(result.status).json({ message: result.message });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Get All Reporting Manager By Vaishali
    async getAllReportingManager(req, res) {
        try {
            const result = await this.userService.getAllReportingManager();
            return res.status(result.status).json({ message: result.message, data: result.data });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Update employee
    async updateEmployee(req, res) {
        try {
            const empId = req.params.empId;
            const result = await this.userService.updateEmployee(empId, req);
            return res.status(result.status).json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log(error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //Todo: Create HR creation
    async hrCreate(req, res) {
        try {
            const { email } = req.body;
            const result = await this.userService.createHr(email);
            // console.log(result);hi
            return res.status(result.status).json({ message: result.message });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo:Create New Admin
    async createNewAdmin(req, res) {
        try {
            const { firstName, email, role } = req.body;
            const result = await this.userService.createNewAdmin(firstName, email, role);
            // console.log(result);hi
            return res.status(result.status).json({ message: result.message });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo:Update Employess shift
    async updateShift(req, res) {
        var _a;
        try {
            const { shiftRequestId, shiftStatus } = req.params;
            const { shiftTime, shiftName } = req.body;
            const updatedShift = await this.userService.updateShift(shiftRequestId, shiftStatus, shiftTime, shiftName);
            if (shiftStatus === "Approved") {
                // Get socket and adminSocket map
                const io = req.app.get("io");
                const adminSockets = req.app.get("adminSockets");
                // Fetch the employee to get their reporting manager and name
                const employee = await user_model_1.userModel
                    .findById(req.user._id)
                    .select("firstName reportingManager");
                if (!employee) {
                    return res.status(404).json({ message: "Employee not found" });
                }
                const message = `${employee.firstName} has changed shift  to ${(_a = updatedShift.data) === null || _a === void 0 ? void 0 : _a.shiftName}.`;
                // ------------------------
                // Notify All Admins (role: 'admin')
                // ------------------------
                const admins = await user_model_1.userModel.find({ role: "Admin" }).select("_id");
                for (const admin of admins) {
                    const adminId = admin._id.toString();
                    const adminSocketId = adminSockets.get(adminId);
                    if (adminSocketId) {
                        io.to(adminSocketId).emit("leave-applied", { message });
                        console.log(message, "admin get nottification");
                    }
                    else {
                        await notification_model_1.Notification.create({
                            recipient: adminId,
                            message,
                            createdAt: new Date(),
                        });
                    }
                }
                // ------------------------
                // Notify All AdminHrs (role: 'Admin-Hr')
                // ------------------------
                const adminHrs = await user_model_1.userModel
                    .find({ role: "Admin-Hr" })
                    .select("_id");
                for (const adminHr of adminHrs) {
                    const adminHrId = adminHr._id.toString();
                    const adminHrSocketId = adminSockets.get(adminHrId);
                    if (adminHrSocketId) {
                        io.to(adminHrSocketId).emit("leave-applied", { message });
                        console.log(message, "admin get nottification");
                    }
                    else {
                        await notification_model_1.Notification.create({
                            recipient: adminHrId,
                            message,
                            createdAt: new Date(),
                        });
                    }
                }
                // ------------------------------------
                // Notify the Employee's Reporting Manager
                // ------------------------------------
                if (employee.reportingManager) {
                    const rmId = employee.reportingManager.toString();
                    const rmSocketId = adminSockets.get(rmId);
                    if (rmSocketId) {
                        // Send real-time notification via socket
                        console.log(rmSocketId, "kokkkok");
                        io.to(rmSocketId).emit("leave-applied", { message });
                        console.log(message, "reporting manager get nottification");
                    }
                    else {
                        // If RM is offline, create DB notification
                        await notification_model_1.Notification.create({
                            recipient: rmId,
                            message,
                            createdAt: new Date(),
                        });
                    }
                }
                // ------------------------
                // Notify Team Lead(role: 'TL')
                // ------------------------
                if (employee.teamId) {
                    const team = await team_model_1.teamModel.findById(employee.teamId);
                    if (team && team.teamLead) {
                        const teamLeadId = team.teamLead.toString();
                        const teamLeadSocketId = adminSockets.get(teamLeadId);
                        if (teamLeadSocketId) {
                            // Send real-time notification via socket
                            console.log(teamLeadSocketId, "kokkkok");
                            io.to(teamLeadSocketId).emit("leave-applied", { message });
                            console.log(message, "reporting manager get nottification");
                        }
                        else {
                            // If RM is offline, create DB notification
                            await notification_model_1.Notification.create({
                                recipient: teamLeadId,
                                message,
                                createdAt: new Date(),
                            });
                        }
                    }
                }
            }
            res
                .status(updatedShift.statusCode)
                .json({ message: updatedShift.message });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo:Manage Password
    async changePassword(req, res) {
        try {
            const userId = req.user._id;
            console.log(userId);
            const { oldPassword, newPassword } = req.body;
            const user = await this.userService.changePassword(userId, oldPassword, newPassword);
            res.status(user.status).json({ message: user.message, data: user.data });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo:Get All employees
    async getAllEmployees(req, res) {
        try {
            const emps = await this.userService.getAllEmployees(req.query);
            res.status(200).json({ message: 'Getting all data', data: emps === null || emps === void 0 ? void 0 : emps.data, meta: emps === null || emps === void 0 ? void 0 : emps.meta });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
};
exports.UserController = UserController;
__decorate([
    (0, inversify_express_utils_1.httpPost)("/create", multer_config_1.upload.fields([
        { name: "adharCard", maxCount: 1 },
        { name: "panCard", maxCount: 1 },
        { name: "bankBook", maxCount: 1 },
        { name: "xStandardMarksheet", maxCount: 1 },
        { name: "xiiStandardMarksheet", maxCount: 1 },
        { name: "degree", maxCount: 1 },
        { name: "experinceLetter", maxCount: 1 },
        { name: "photo", maxCount: 1 },
    ])),
    __param(0, (0, inversify_express_utils_1.request)()),
    __param(1, (0, inversify_express_utils_1.response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "createUser", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getall" /*, authMiddleware, roleWiseAuthrization('admin')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getAllEmp", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/:empId", auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('admin')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getEmpById", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)("/:empId", auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('admin')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "empDeleteById", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getallrm", auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('Admin')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getAllReportingManager", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)("/:empId", auth_middleware_1.authMiddleware, multer_config_1.upload.fields([
        { name: "adharCard", maxCount: 1 },
        { name: "panCard", maxCount: 1 },
        { name: "bankBook", maxCount: 1 },
        { name: "xStandardMarksheet", maxCount: 1 },
        { name: "xiiStandardMarksheet", maxCount: 1 },
        { name: "degree", maxCount: 1 },
        { name: "experinceLetter", maxCount: 1 },
        { name: "photo", maxCount: 1 },
    ])),
    __param(0, (0, inversify_express_utils_1.request)()),
    __param(1, (0, inversify_express_utils_1.response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "updateEmployee", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/hrcreation", auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)("admin")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "hrCreate", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/createadmin", auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)("admin")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "createNewAdmin", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)("/updateshift/:shiftRequestId/:shiftStatus", auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)("Admin", "Admin-Hr")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "updateShift", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)("/changepassword", auth_middleware_1.authMiddleware),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "changePassword", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getallemps', auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('Admin', 'Admin-Hr', 'Jr-Hr')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "getAllEmployees", null);
exports.UserController = UserController = __decorate([
    (0, inversify_express_utils_1.controller)("/api/emp"),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.UserService)),
    __metadata("design:paramtypes", [user_service_1.UserService])
], UserController);
