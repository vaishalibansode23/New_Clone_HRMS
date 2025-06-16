import { injectable } from "inversify";
import { teamModel } from "./team.model";
import { userModel } from "../users/user.model";

@injectable()
export class TeamRepo {

  //todo :get team details by id      
  getTeamDetails = async(_id:string) =>{
    try {
         const team=await teamModel.findById(_id).populate({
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
         if(!team)
         {
                return {status:404,message:"Team Not Found"};
         }
         return {status:200,message:"Success",teamDetail:team};
    } catch (error) {
            return { status: 500, message: "Internal Server Error" };
    }
  }
  //todo : Get All Teams with count
  getAllTeams = async () => {
    try {
      const allTeams = await teamModel.find({}).populate("teamLead", "name");
      const allTeamsCount = allTeams.length;
      const teamDetails = allTeams.map((team) => {
        const memberCount = (team.members?.length || 0) + 3;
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
    } catch (error) {
      return { status: 500, message: "Internal Server Error" };
    }
  };

  //todo:Fetch Members
  getAllMembers = async () => {
    try {
      const members = await userModel.find({
        role: { $in: ["employee", "admin-hr"] },
      }).sort({firstName:1});
      if (members.length == 0) {
        return { status: 404, message: "No members Found" };
      }
      return { status: 200, message: "OK", data: members };
    } catch (error) {}
  };

  //todo :Fetch Reporting Manger
  getAllReportingManager = async () => {
    try {
      const RM = await userModel.find({role: { $in: ["Reporting-Manager", "Admin","Admin-Hr"]}}).sort({firstName:1});
      if (RM.length == 0) {
        return { status: 404, message: "No Reporting Manager Found" };
      }
      return { status: 200, message: "OK", data: RM };
    } catch (error) {
      return { status: 500, message: "Internal Server Error" };
    }
  };

  //todo :Fetch teamLead
  getAllTeamLead = async () => {
    try {
      const TL = await userModel.find({role: { $in: ["TL", "Admin"]}}).sort({firstName:1});
      if (TL.length <= 0) {
        return { status: 404, message: "No Team Lead Found" };
      }
      return { status: 200, message: "OK", data: TL };
    } catch (error) {
      return { status: 500, message: "Internal Server Error" };
    }
  };

  //todo:Create Team
  createTeam = async (
    teamName: string,
    teamLead: string,
    reportingManager: string,
    members: string[]
  ) => {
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
      const newTeam = new teamModel({
        teamName,
        admin: "admin",
        teamLead,
        reportingManager,
        members,
      });
      await newTeam.save();
      await userModel.updateMany(
        { _id: { $in: allMemberIds } },
        { $set: { teamId: newTeam._id } }
      );
      return { status: 201, message: "Successfully created team" };
    } catch (error) {
      return { status: 500, message: "Internal Server Error" };
    }
  };
}
