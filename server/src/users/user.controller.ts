import { inject } from "inversify";
import {
  controller,
  httpDelete,
  httpGet,
  httpPatch,
  httpPost,
  request,
  response,
} from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { UserService } from "./user.service";
import { Request, Response } from "express";
import { upload } from "../config/multer.config";
import { authMiddleware } from "../middleware/auth.middleware";
import { roleWiseAuthrization } from "../middleware/roleWiseAuthrization.middleware";

@controller("/api/emp")
export class UserController {
  constructor(@inject(TYPES.UserService) private userService: UserService) {}

  //TODO: Create employee
  @httpPost(
    "/create",
    upload.fields([
      { name: "adharCard", maxCount: 1 },
      { name: "panCard", maxCount: 1 },
      { name: "bankBook", maxCount: 1 },
      { name: "xStandardMarksheet", maxCount: 1 },
      { name: "xiiStandardMarksheet", maxCount: 1 },
      { name: "degree", maxCount: 1 },
      { name: "experinceLetter", maxCount: 1 },
      { name: "photo", maxCount: 1 },
    ])
  )
  async createUser(@request() req: Request, @response() res: Response) {
    try {
      const result = await this.userService.createUser(req.body, req);
      return res.status(result.status).json({ message: result.message });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Get all employee
  @httpGet("/getall"/*, authMiddleware, roleWiseAuthrization('admin')*/)
  async getAllEmp(req: Request, res: Response){
    try {
      const result = await this.userService.getAllEmp()
      return res.status(result.status).json({message: result.message, data: result.data})
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Get by id
  @httpGet("/:empId", authMiddleware, roleWiseAuthrization('admin'))
  async getEmpById(req: Request, res: Response){
    try {
      const{empId} = req.params;
      console.log(empId);
      
      const result = await this.userService.getEmpById(empId)
      return res.status(result.status).json({message: result.message, data: result.data})
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Emp delete by id
  @httpDelete("/:empId", authMiddleware, roleWiseAuthrization('admin'))
  async empDeleteById(req: Request, res: Response){
    try {
      const {empId} = req.params;
      const result = await this.userService.empDeleteById(empId);
      return res.status(result.status).json({message: result.message})
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });                 
    }
  }

  //TODO: Update employee
  @httpPatch(
  "/:empId",
  authMiddleware,
  upload.fields([
    { name: "adharCard", maxCount: 1 },
    { name: "panCard", maxCount: 1 },
    { name: "bankBook", maxCount: 1 },
    { name: "xStandardMarksheet", maxCount: 1 },
    { name: "xiiStandardMarksheet", maxCount: 1 },
    { name: "degree", maxCount: 1 },
    { name: "experinceLetter", maxCount: 1 },
    { name: "photo", maxCount: 1 },
  ])
)
async updateEmployee(@request() req: Request, @response() res: Response) {
  try {
    const empId = req.params.empId;
    const result = await this.userService.updateEmployee(empId, req);
    return res.status(result.status).json({ message: result.message, data: result.data });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
  //Todo: Create HR creation
   @httpPost("/hrcreation", authMiddleware, roleWiseAuthrization('admin'))
  async hrCreate(req: Request, res: Response){
    try {
      const {email} = req.body;
      const result = await this.userService.createHr(email);
     // console.log(result);hi
      
      return res
        .status(result.status)
        .json({ message: result.message});
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
}
