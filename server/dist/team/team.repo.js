"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamRepo = void 0;
const inversify_1 = require("inversify");
const team_model_1 = require("./team.model");
const user_model_1 = require("../users/user.model");
let TeamRepo = class TeamRepo {
    constructor() {
        //todo :get team details by id      
        this.getTeamDetails = async (_id) => {
            try {
                const team = await team_model_1.teamModel.findById(_id).populate({
                    path: "members",
                    select: "firstName gender status role departmentId designationId shiftId",
                    populate: [
                        {
                            path: "departmentId",
                            select: "deptType deptName",
                        },
                        {
                            path: "designationId",
                            select: "roleName",
                        },
                        {
                            path: "shiftId",
                            select: "shiftName time",
                        },
                    ]
                });
                if (!team) {
                    return { status: 404, message: "Team Not Found" };
                }
                return { status: 200, message: "Success", teamDetail: team };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
        //todo : Get All Teams with count
        this.getAllTeams = async () => {
            try {
                const allTeams = await team_model_1.teamModel.find({}).populate("teamLead", "name");
                const allTeamsCount = allTeams.length;
                const teamDetails = allTeams.map((team) => {
                    var _a;
                    const memberCount = (((_a = team.members) === null || _a === void 0 ? void 0 : _a.length) || 0) + 3;
                    const TL = team.teamLead || "Unknown";
                    return {
                        teamName: team.teamName,
                        teamLead: TL,
                        memberCount: memberCount,
                    };
                });
                return {
                    status: 200,
                    message: "Success",
                    teamCount: allTeamsCount,
                    teams: teamDetails,
                };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
        //todo:Fetch Members
        this.getAllMembers = async () => {
            try {
                const members = await user_model_1.userModel.find({
                    role: { $in: ["employee", "admin-hr"] },
                }).sort({ firstName: 1 });
                if (members.length == 0) {
                    return { status: 404, message: "No members Found" };
                }
                return { status: 200, message: "OK", data: members };
            }
            catch (error) { }
        };
        //todo :Fetch Reporting Manger
        this.getAllReportingManager = async () => {
            try {
                const RM = await user_model_1.userModel.find({ role: { $in: ["Reporting-Manager", "Admin", "Admin-Hr"] } }).sort({ firstName: 1 });
                if (RM.length == 0) {
                    return { status: 404, message: "No Reporting Manager Found" };
                }
                return { status: 200, message: "OK", data: RM };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
        //todo :Fetch teamLead
        this.getAllTeamLead = async () => {
            try {
                const TL = await user_model_1.userModel.find({ role: { $in: ["TL", "Admin"] } }).sort({ firstName: 1 });
                if (TL.length <= 0) {
                    return { status: 404, message: "No Team Lead Found" };
                }
                return { status: 200, message: "OK", data: TL };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
        //todo:Create Team
        this.createTeam = async (teamName, teamLead, reportingManager, members) => {
            try {
                if (!teamName || !teamLead || !reportingManager) {
                    return {
                        status: 400,
                        message: "teamName teamLead reportingManager are required",
                    };
                }
                const allMemberIds = [
                    ...new Set([...members, teamLead, reportingManager]),
                ];
                const newTeam = new team_model_1.teamModel({
                    teamName,
                    admin: "admin",
                    teamLead,
                    reportingManager,
                    members,
                });
                await newTeam.save();
                await user_model_1.userModel.updateMany({ _id: { $in: allMemberIds } }, { $set: { teamId: newTeam._id } });
                return { status: 201, message: "Successfully created team" };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
    }
};
exports.TeamRepo = TeamRepo;
exports.TeamRepo = TeamRepo = __decorate([
    (0, inversify_1.injectable)()
], TeamRepo);
