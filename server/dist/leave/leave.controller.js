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
exports.LeaveController = void 0;
const inversify_1 = require("inversify");
const inversify_express_utils_1 = require("inversify-express-utils");
const type_inversify_1 = require("../inversify/type.inversify");
const leave_service_1 = require("./leave.service");
const auth_middleware_1 = require("../middleware/auth.middleware");
const roleWiseAuthrization_middleware_1 = require("../middleware/roleWiseAuthrization.middleware");
const leave_dto_1 = require("./leave.dto");
const validateDto_middleware_1 = require("../middleware/validateDto.middleware");
const user_model_1 = require("../users/user.model");
const notification_model_1 = require("../nottification/notification.model");
const leave_model_1 = require("./leave.model");
const team_model_1 = require("../team/team.model");
let LeaveController = class LeaveController {
    constructor(leaveService) {
        this.leaveService = leaveService;
    }
    //todo:1) Apply For Leave
    async applyForLeave(req, res) {
        try {
            const { empId, empName, leaveType, day, fromDate, toDate, reason, fromDayType, toDayType } = req.body;
            const userId = req.user._id;
            //console.log(userId,"in controller");
            const leave = await this.leaveService.applyForLeave(userId, empId, empName, leaveType, day, fromDate, toDate, reason, fromDayType, toDayType);
            // Get socket and adminSocket map
            const io = req.app.get("io");
            const adminSockets = req.app.get("adminSockets");
            // Fetch the employee to get their reporting manager and name
            const employee = await user_model_1.userModel
                .findById(userId)
                .select("firstName reportingManager");
            if (!employee) {
                return res.status(404).json({ message: "Employee not found" });
            }
            const message = `${employee.firstName} has applied for ${leaveType} leave from ${fromDate} to ${toDate}.`;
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
            const adminHrs = await user_model_1.userModel.find({ role: "Admin-Hr" }).select("_id");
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
            // console.log(userId,"in controller 1");
            // console.log(leave);
            return res.status(leave.status).json({ message: leave.message });
        }
        catch (error) {
            return res.status(500).json({ message: "Internal Server Error", error });
        }
    }
    //todo:2) Update leaveStatus
    async updateLeaveStatus(req, res) {
        var _a, _b;
        try {
            const { leaveStatus } = req.body;
            const { leaveId } = req.params;
            const userId = req.user._id;
            const updatedLeave = await this.leaveService.updateLeaveStatus(leaveStatus, leaveId);
            //if (updatedLeave.leaveStatus === "Approved") {
            // Get socket and adminSocket map
            const io = req.app.get("io");
            const adminSockets = req.app.get("adminSockets");
            // Fetch the employee to get their reporting manager and name
            const leave = await leave_model_1.leaveModel.findById(leaveId);
            const employee = await user_model_1.userModel
                .findById(leave === null || leave === void 0 ? void 0 : leave.userId)
                .select("firstName reportingManager");
            if (!employee) {
                return res.status(404).json({ message: "Employee not found" });
            }
            let message;
            const user = await user_model_1.userModel.findById({ _id: userId });
            const fromDateStr = (_a = leave === null || leave === void 0 ? void 0 : leave.fromDate) === null || _a === void 0 ? void 0 : _a.toISOString().split('T')[0];
            const toDateStr = (_b = leave === null || leave === void 0 ? void 0 : leave.toDate) === null || _b === void 0 ? void 0 : _b.toISOString().split('T')[0];
            if (updatedLeave.leaveStatus === "Approved") {
                message = `${employee.firstName} is on ${leave === null || leave === void 0 ? void 0 : leave.leaveType} leave from ${fromDateStr} to ${toDateStr} . Leave Approved By ${user === null || user === void 0 ? void 0 : user.firstName}`;
            }
            else {
                message = `${employee.firstName}'s ${leave === null || leave === void 0 ? void 0 : leave.leaveType} leave from ${fromDateStr} to ${toDateStr} has been Rejected By ${user === null || user === void 0 ? void 0 : user.firstName}`;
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
            // Notify Team Lead(role: 'TL')
            // ------------------------
            if (employee.teamId && updatedLeave.leaveStatus === "Approved") {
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
            // ------------------------
            // Notify All AdminHrs (role: 'Admin-Hr')
            // ------------------------
            if (updatedLeave.leaveStatus === "Approved") {
                const adminHrs = await user_model_1.userModel
                    .find({ role: "Admin-Hr" })
                    .select("_id");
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
                            message,
                            createdAt: new Date(),
                        });
                    }
                }
            }
            // ------------------------
            // Notify All AdminHrs (role: 'Jr-Hr')
            // ------------------------
            if (updatedLeave.leaveStatus === "Approved") {
                const jrHrs = await user_model_1.userModel
                    .find({ role: "Jr-Hr" })
                    .select("_id");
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
                            message,
                            createdAt: new Date(),
                        });
                    }
                }
            }
            //}
            res.status(updatedLeave.status).json({ message: updatedLeave.message });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo: 3) Get all Approved Leave
    async getAllApprovedLeave(req, res) {
        try {
            const approvedLeaves = await this.leaveService.getAllApprovedLeave(req.query);
            res
                .status(approvedLeaves.status)
                .json({
                message: "Getting all Recordes",
                data: approvedLeaves.data,
                meta: approvedLeaves.meta,
            });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo: 4) Get All 'Pending' leaves
    async getAllPendingLeaves(req, res) {
        try {
            const pendingLeaves = await this.leaveService.getAllPendingLeaves(req.query);
            res
                .status(pendingLeaves.status)
                .json({
                ErrorMessage: pendingLeaves.message,
                message: "Getting all data",
                data: pendingLeaves === null || pendingLeaves === void 0 ? void 0 : pendingLeaves.data,
                meta: pendingLeaves === null || pendingLeaves === void 0 ? void 0 : pendingLeaves.meta,
            });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo:5) Get Approved Leave By EmployeeId
    async getApprovedLeavesByEmployee(req, res) {
        try {
            const { userId } = req.params;
            const approvedLeaves = await this.leaveService.getApprovedLeavesByEmployee(req.query, userId);
            res
                .status(approvedLeaves.status)
                .json({
                message: "Getting all Recordes",
                data: approvedLeaves.data,
                meta: approvedLeaves.meta,
            });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO:Get Balance Leaves Of Each Employee
    async getBalanceLeavesOfEachEmployee(req, res) {
        try {
            const balanceLeaves = await this.leaveService.getBalanceLeavesOfEachEmployee();
            res.status(200).json({ message: "Success", data: balanceLeaves });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
};
exports.LeaveController = LeaveController;
__decorate([
    (0, inversify_express_utils_1.httpPost)("/apply", (0, validateDto_middleware_1.validateDto)(leave_dto_1.LeaveDto), auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)("Admin-Hr", "Jr-Hr", "Employee", "TL", "Reporting-Manager")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], LeaveController.prototype, "applyForLeave", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)("/update/:leaveId", auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)("Admin", "Reporting-Manager")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], LeaveController.prototype, "updateLeaveStatus", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getall", auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)("Admin", "Admin-Hr")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], LeaveController.prototype, "getAllApprovedLeave", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getpending'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], LeaveController.prototype, "getAllPendingLeaves", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getbyempid/:userId", auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)("Admin", "Admin-Hr")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], LeaveController.prototype, "getApprovedLeavesByEmployee", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/balanceleaves', auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('Admin', 'Admin-Hr')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], LeaveController.prototype, "getBalanceLeavesOfEachEmployee", null);
exports.LeaveController = LeaveController = __decorate([
    (0, inversify_express_utils_1.controller)("/api/leave"),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.LeaveService)),
    __metadata("design:paramtypes", [leave_service_1.LeaveService])
], LeaveController);
