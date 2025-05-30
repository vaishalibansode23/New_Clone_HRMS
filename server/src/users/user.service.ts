import { Request } from 'express';
import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { UserRepo } from "./user.repo";

@injectable()
export class UserService{

    constructor(@inject(TYPES.UserRepo) private userRepo: UserRepo){}

    //TODO: Service for create User
    async createUser(data: any, req: Request){
        const result = await this.userRepo.createUser(data, req)
    }

}