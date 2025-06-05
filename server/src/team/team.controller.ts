import { inject } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { TeamService } from "./team.service";
import { controller, httpPatch, httpPost, request, response } from "inversify-express-utils";
import { Request, Response } from "express";
import { authMiddleware } from "../middleware/auth.middleware";

@controller("/api/team")
export class TeamController{

    constructor(@inject(TYPES.TeamService) private teamService: TeamService){}

    //TODO: Create team
    @httpPost("/create" /*authMiddleware*/)
    async create(@request() req: Request, @response() res: Response) {
        try {
            console.log("hiiiii");
            
            const { name, leadId, member } = req.body;
            const team = await this.teamService.createTeam({ name, leadId, member });
            res.status(201).json({ message: "Team created successfully", data: team });
        } catch (error) {
            res.status(500).json({ message: "Failed to create team", error: error });
        }
    }

    //TODO: Add employee to team
    @httpPatch("/add")
    async addEmployee(req: Request, res: Response){
        try {
            
        } catch (error) {
            
        }
    }

}