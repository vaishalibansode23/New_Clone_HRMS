import { inject } from "inversify";
import { controller, httpPost, request, response } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { UserService } from "./user.service";
import {  Request,  Response } from "express";
import { upload } from "../config/multer.config";

@controller("/api/emp")
export class UserController{

    constructor(@inject(TYPES.UserService) private userService: UserService){}

    @httpPost("/create", upload.fields([
        { name: "adharCard", maxCount: 1 },
        { name: "panCard", maxCount: 1 },
        { name: "bankBook", maxCount: 1 },
        { name: "xStandardMarksheet", maxCount: 1 },
        { name: "xiiStandardMarksheet", maxCount: 1 },
        { name: "degree", maxCount: 1 },
        { name: "experinceLetter", maxCount: 1 },
        { name: "photo", maxCount: 1 }
    ]))
    async createUser(@request() req: Request, @response() res: Response){
        try {
            const result = await this.userService.createUser(req.body, req)
        } catch (error) {
            
        }
    }

}