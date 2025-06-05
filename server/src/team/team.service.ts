import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { TeamRepo } from "./team.repo";

@injectable()
export class TeamService{

    constructor(@inject(TYPES.TeamRepo) private teamRepo: TeamRepo) {}
    
     async createTeam(data: any) {
        return await this.teamRepo.create(data);
    }

}