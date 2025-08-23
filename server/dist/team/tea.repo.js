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
let TeamRepo = class TeamRepo {
    constructor() {
        this.createTeam = async (teamName, teamLead, reportingManager, members) => {
            //     try {
            //             if (!teamName || !teamLead || !reportingManager) {
            //                 throw new Error("Team name, team lead, and reporting manager are required.");
            //             }
            //             const teamLead=await User.find({role:"teamLead"});
            //     } catch (error) {
            //     }
        };
    }
};
exports.TeamRepo = TeamRepo;
exports.TeamRepo = TeamRepo = __decorate([
    (0, inversify_1.injectable)()
], TeamRepo);
