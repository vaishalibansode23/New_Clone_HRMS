import { injectable } from "inversify";
import { temaModel } from "./team.model";

@injectable()
export class TeamRepo {

    async create(teamData: any): Promise<any> {
        const team = new temaModel(teamData);
        return await team.save();
    }

}