import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { TeamRepo } from "./team.repo";

@injectable()
export class TeamService {

  constructor(@inject(TYPES.TeamRepo) private teamRepo: TeamRepo) {}
   
  //todo :get team details by id
  getTeamDetails = async (_id:string) =>{
    return await this.teamRepo.getTeamDetails(_id);
  } 

  //todo : Get All Teams with count
  getAllTeams = async () => {
    return await this.teamRepo.getAllTeams();
  };

  //todo:Fetch Members
  getAllMembers = async () => {
    return await this.teamRepo.getAllMembers();
  };

  //todo :Fetch Reporting Manger
  getAllReportingManager = async () => {
    return await this.teamRepo.getAllReportingManager();
  };

  //todo :Fetch teamLead
  getAllTeamLead = async () => {
    return await this.teamRepo.getAllTeamLead();
  };

  //todo:Create Team
  createTeam = async (
    teamName: string,
    teamLead: string,
    reportingManager: string,
    members: string[]
  ) => {
    return await this.teamRepo.createTeam(
      teamName,
      teamLead,
      reportingManager,
      members
    );
  };
}
