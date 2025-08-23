import { inject } from "inversify";
import { controller, httpGet, httpPost } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { TeamService } from "./team.service";
import { Request, Response } from "express";
import { authMiddleware, AuthRequest } from "../middleware/auth.middleware";
import { roleWiseAuthrization } from "../middleware/roleWiseAuthrization.middleware";
import { TeamDto } from "./team.dto";
import { validateDto } from "../middleware/validateDto.middleware";
import { userModel } from "../users/user.model";
import { Notification } from "../nottification/notification.model";

@controller("/api/team")
export class TeamController {
  constructor(@inject(TYPES.TeamService) private teamService: TeamService) {}

  //todo:Create Team
  @httpPost(
    "/create",
    /*validateDto(TeamDto),*/
    authMiddleware,
    roleWiseAuthrization("Admin", "Admin-Hr")
  )
  async createTeam(req: AuthRequest, res: Response) {
    try {
      const { teamName, teamLead, reportingManager, members } = req.body;
      const team = await this.teamService.createTeam(
        teamName,
        teamLead,
        reportingManager,
        members
      );

            // Get socket and adminSocket map
            const io = req.app.get("io");
            const adminSockets = req.app.get("adminSockets");
            // Fetch the employee by id to get the name of employee
            const employee = await userModel.findById(req.user._id);
            if (!employee) {
              return res.status(404).json({ message: "Employee not found" });
            }
            const message = `New Team ${teamName} has created by ${employee.role} ${employee.firstName}`;
     
            // ------------------------
            // Notify All Admins (role: 'admin')
            // ------------------------
            const admins = await userModel.find({ role: "Admin" }).select("_id");
            for (const admin of admins) {
              const adminId = admin._id.toString();
              const adminSocketId = adminSockets.get(adminId);
      
              if (adminSocketId) {
                io.to(adminSocketId).emit("leave-applied", { message });
                console.log(message, "admin get nottification");
              } else {
                await Notification.create({
                  recipient: adminId,
                  name:employee.firstName,
                  message,
                  createdAt: new Date(),
                });
              }
            }
      
            // ------------------------
            // Notify All AdminHrs (role: 'Admin-Hr')
            // ------------------------
            const adminHrs = await userModel.find({ role: "Admin-Hr" }).select("_id");
            for (const adminHr of adminHrs) {
              const adminHrId = adminHr._id.toString();
              const adminHrSocketId = adminSockets.get(adminHrId);
      
              if (adminHrSocketId) {
                io.to(adminHrSocketId).emit("leave-applied", { message });
                console.log(message, "Admin-Hr get nottification");
              } else {
                await Notification.create({
                  recipient: adminHrId,
                  name:employee.firstName,
                  message,
                  createdAt: new Date(),
                });
              }
            }
      
            // ------------------------
            // Notify All AdminHrs (role: 'Jr-Hr')
            // ------------------------
            const jrHrs = await userModel.find({ role: "Jr-Hr" }).select("_id");
            for (const jrHr of jrHrs) {
              const jrHrId = jrHr._id.toString();
              const jrHrSocketId = adminSockets.get(jrHrId);
      
              if (jrHrSocketId) {
                io.to(jrHrSocketId).emit("leave-applied", { message });
                console.log(message, "jrHr get nottification");
              } else {
                await Notification.create({
                  recipient: jrHrId,
                  name:employee.firstName,
                  message,
                  createdAt: new Date(),
                });
              }
            }
      
      res.status(team.status).json({ message: team.message });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo :Fetch teamLead
  @httpGet(
    "/getteamlead",
    authMiddleware,
    roleWiseAuthrization("Admin", "Admin-Hr")
  )
  async getAllTeamLead(req: Request, res: Response) {
    try {
      const teamLeads = await this.teamService.getAllTeamLead();
      res
        .status(teamLeads.status)
        .json({ message: teamLeads.message, teamLeads: teamLeads.data });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo :Fetch Reporting Manger
  @httpGet(
    "/getreportingmanager",
    authMiddleware,
    roleWiseAuthrization("Admin", "Admin-Hr")
  )
  async getAllReportingManager(req: Request, res: Response) {
    try {
      const reportingManager = await this.teamService.getAllReportingManager();
      res
        .status(reportingManager.status)
        .json({
          message: reportingManager.message,
          teamLeads: reportingManager.data,
        });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo:Fetch Members
  @httpGet(
    "/getmembers",
    authMiddleware,
    roleWiseAuthrization("Admin", "Admin-Hr")
  )
  async getAllMembers(req: Request, res: Response) {
    try {
      const member = await this.teamService.getAllMembers();
      res
        .status(member?.status ?? 500)
        .json({ message: member?.message, members: member?.data });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo : Get All Teams with count
  @httpGet(
    "/getallteams",
    authMiddleware,
    roleWiseAuthrization("Admin", "Admin-Hr")
  )
  async getAllTeams(req: Request, res: Response) {
    try {
      const teams = await this.teamService.getAllTeams();
      res
        .status(teams.status)
        .json({
          message: teams.message,
          totalTeams: teams.teamCount,
          teamDetails: teams.teams,
        });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  // //todo :get team details by id
  @httpGet('/getbyid/:teamId',authMiddleware,
    roleWiseAuthrization("Admin", "Admin-Hr"))
    async getTeamDetails(req: Request, res: Response)
    {
      try {
          const {teamId}=req.params;
          const teamDetails=await this.teamService.getTeamDetails(teamId);
          res.status(teamDetails.status).json({message:teamDetails.message,teamDetail:teamDetails.teamDetail});
      } catch (error) {
          res.status(500).json({ message: "Internal Server Error" });
      }
    }
}
