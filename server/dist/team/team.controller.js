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
exports.TeamController = void 0;
const inversify_1 = require("inversify");
const inversify_express_utils_1 = require("inversify-express-utils");
const type_inversify_1 = require("../inversify/type.inversify");
const team_service_1 = require("./team.service");
const auth_middleware_1 = require("../middleware/auth.middleware");
const roleWiseAuthrization_middleware_1 = require("../middleware/roleWiseAuthrization.middleware");
const user_model_1 = require("../users/user.model");
const notification_model_1 = require("../nottification/notification.model");
let TeamController = class TeamController {
    constructor(teamService) {
        this.teamService = teamService;
    }
    //todo:Create Team
    async createTeam(req, res) {
        try {
            const { teamName, teamLead, reportingManager, members } = req.body;
            const team = await this.teamService.createTeam(teamName, teamLead, reportingManager, members);
            // Get socket and adminSocket map
            const io = req.app.get("io");
            const adminSockets = req.app.get("adminSockets");
            // Fetch the employee by id to get the name of employee
            const employee = await user_model_1.userModel.findById(req.user._id);
            if (!employee) {
                return res.status(404).json({ message: "Employee not found" });
            }
            const message = `New Team ${teamName} has created by ${employee.role} ${employee.firstName}`;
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
            res.status(team.status).json({ message: team.message });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo :Fetch teamLead
    async getAllTeamLead(req, res) {
        try {
            const teamLeads = await this.teamService.getAllTeamLead();
            res
                .status(teamLeads.status)
                .json({ message: teamLeads.message, teamLeads: teamLeads.data });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo :Fetch Reporting Manger
    async getAllReportingManager(req, res) {
        try {
            const reportingManager = await this.teamService.getAllReportingManager();
            res
                .status(reportingManager.status)
                .json({
                message: reportingManager.message,
                teamLeads: reportingManager.data,
            });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo:Fetch Members
    async getAllMembers(req, res) {
        var _a;
        try {
            const member = await this.teamService.getAllMembers();
            res
                .status((_a = member === null || member === void 0 ? void 0 : member.status) !== null && _a !== void 0 ? _a : 500)
                .json({ message: member === null || member === void 0 ? void 0 : member.message, members: member === null || member === void 0 ? void 0 : member.data });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo : Get All Teams with count
    async getAllTeams(req, res) {
        try {
            const teams = await this.teamService.getAllTeams();
            res
                .status(teams.status)
                .json({
                message: teams.message,
                totalTeams: teams.teamCount,
                teamDetails: teams.teams,
            });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    // //todo :get team details by id
    async getTeamDetails(req, res) {
        try {
            const { teamId } = req.params;
            const teamDetails = await this.teamService.getTeamDetails(teamId);
            res.status(teamDetails.status).json({ message: teamDetails.message, teamDetail: teamDetails.teamDetail });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
};
exports.TeamController = TeamController;
__decorate([
    (0, inversify_express_utils_1.httpPost)("/create", 
    /*validateDto(TeamDto),*/
    auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)("Admin", "Admin-Hr")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], TeamController.prototype, "createTeam", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getteamlead", auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)("Admin", "Admin-Hr")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], TeamController.prototype, "getAllTeamLead", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getreportingmanager", auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)("Admin", "Admin-Hr")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], TeamController.prototype, "getAllReportingManager", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getmembers", auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)("Admin", "Admin-Hr")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], TeamController.prototype, "getAllMembers", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getallteams", auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)("Admin", "Admin-Hr")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], TeamController.prototype, "getAllTeams", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getbyid/:teamId', auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)("Admin", "Admin-Hr")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], TeamController.prototype, "getTeamDetails", null);
exports.TeamController = TeamController = __decorate([
    (0, inversify_express_utils_1.controller)("/api/team"),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.TeamService)),
    __metadata("design:paramtypes", [team_service_1.TeamService])
], TeamController);
