import { inject } from "inversify";
import { controller, httpGet, httpPost } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { TeamService } from "./team.service";
import { Request, Response } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { roleWiseAuthrization } from "../middleware/roleWiseAuthrization.middleware";
import { TeamDto } from "./team.dto";
import { validateDto } from "../middleware/validateDto.middleware";

@controller("/api/team")
export class TeamController {
  constructor(@inject(TYPES.TeamService) private teamService: TeamService) {}

  //todo:Create Team
  @httpPost(
    "/create",
    validateDto(TeamDto),
    authMiddleware,
    roleWiseAuthrization("admin", "admin-hr")
  )
  async createTeam(req: Request, res: Response) {
    try {
      const { teamName, teamLead, reportingManager, members } = req.body;
      const team = await this.teamService.createTeam(
        teamName,
        teamLead,
        reportingManager,
        members
      );
      res.status(team.status).json({ message: team.message });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo :Fetch teamLead
  @httpGet(
    "/getteamlead",
    authMiddleware,
    roleWiseAuthrization("admin", "admin-hr")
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
    roleWiseAuthrization("admin", "admin-hr")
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
    roleWiseAuthrization("admin", "admin-hr")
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
    roleWiseAuthrization("admin", "admin-hr")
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
  @httpGet('/getbyid',authMiddleware,
    roleWiseAuthrization("admin", "admin-hr"))
    async getTeamDetails(req: Request, res: Response)
    {
      try {
          const {_id}=req.params;
          const teamDetails=await this.teamService.getTeamDetails(_id);
          res.status(teamDetails.status).json({message:teamDetails.message,teamDetail:teamDetails.teamDetail});
      } catch (error) {
          res.status(500).json({ message: "Internal Server Error" });
      }
    }
}
