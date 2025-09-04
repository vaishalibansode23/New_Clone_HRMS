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
import { authMiddleware, AuthRequest } from "../middleware/auth.middleware";
import { roleWiseAuthrization } from "../middleware/roleWiseAuthrization.middleware";
import { userModel } from "./user.model";
import { Notification } from "../nottification/notification.model";
import { teamModel } from "../team/team.model";

@controller("/api/emp")
export class UserController {
  constructor(@inject(TYPES.UserService) private userService: UserService) {}

  // @httpGet("/test-socket")
  // getDahsboard(req: Request, res: Response) {
  //   res.render("socketTest");
  // }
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
      // Get socket and adminSocket map
      const io = req.app.get("io");
      const adminSockets = req.app.get("adminSockets");
      // Fetch the employee by id to get the name of employee
      const employee = await userModel.findById(result.id);
      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }
      console.log(employee);
      console.log(employee.firstName);
      console.log(result.data?.firstName, "kkkkkk");
      const message = `${result.data?.firstName} has resgistered as new active ${employee.role}`;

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

      return res.status(result.status).json({ message: result.message });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Get all employee
  @httpGet("/getall", authMiddleware, roleWiseAuthrization('Admin', 'Admin-Hr','Jr-Hr'))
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

   //TODO: Get All Reporting Manager By Vaishali
  @httpGet("/getallrm", authMiddleware, roleWiseAuthrization('Admin'))
async getAllReportingManager(req: Request, res: Response) {
  try {
    const result = await this.userService.getAllReportingManager();
    return res.status(result.status).json({ message: result.message, data: result.data });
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
  @httpPost("/hrcreation", authMiddleware, roleWiseAuthrization("admin"))
  async hrCreate(req: Request, res: Response) {
    try {
      const { email } = req.body;
      const result = await this.userService.createHr(email);
      // console.log(result);hi

      return res.status(result.status).json({ message: result.message });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo:Create New Admin
   @httpPost("/createadmin", authMiddleware, roleWiseAuthrization("admin"))
  async createNewAdmin(req: Request, res: Response) {
    try {
      const { firstName,
      email,
      role } = req.body;
      const result = await this.userService.createNewAdmin(firstName,email,role);
      // console.log(result);hi
      return res.status(result.status).json({ message: result.message });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo:Update Employess shift
  @httpPatch(
    "/updateshift/:shiftRequestId/:shiftStatus",
    authMiddleware,
    roleWiseAuthrization("Admin", "Admin-Hr")
  )
  async updateShift(req: AuthRequest, res: Response) {
    try {
      const { shiftRequestId, shiftStatus } = req.params;
      const { shiftTime, shiftName } = req.body;
      const updatedShift = await this.userService.updateShift(
        shiftRequestId,
        shiftStatus,
        shiftTime,
        shiftName
      );
      if (shiftStatus === "Approved") {
        // Get socket and adminSocket map
        const io = req.app.get("io");
        const adminSockets = req.app.get("adminSockets");

        // Fetch the employee to get their reporting manager and name
        const employee = await userModel
          .findById(req.user._id)
          .select("firstName reportingManager");
        if (!employee) {
          return res.status(404).json({ message: "Employee not found" });
        }
        const message = `${employee.firstName} has changed shift  to ${updatedShift.data?.shiftName}.`;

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
              message,
              createdAt: new Date(),
            });
          }
        }

        // ------------------------
        // Notify All AdminHrs (role: 'Admin-Hr')
        // ------------------------
        const adminHrs = await userModel
          .find({ role: "Admin-Hr" })
          .select("_id");
        for (const adminHr of adminHrs) {
          const adminHrId = adminHr._id.toString();
          const adminHrSocketId = adminSockets.get(adminHrId);

          if (adminHrSocketId) {
            io.to(adminHrSocketId).emit("leave-applied", { message });
            console.log(message, "admin get nottification");
          } else {
            await Notification.create({
              recipient: adminHrId,
              message,
              createdAt: new Date(),
            });
          }
        }

        // ------------------------------------
        // Notify the Employee's Reporting Manager
        // ------------------------------------
        if (employee.reportingManager) {
          const rmId = employee.reportingManager.toString();
          const rmSocketId = adminSockets.get(rmId);

          if (rmSocketId) {
            // Send real-time notification via socket
            console.log(rmSocketId, "kokkkok");

            io.to(rmSocketId).emit("leave-applied", { message });
            console.log(message, "reporting manager get nottification");
          } else {
            // If RM is offline, create DB notification
            await Notification.create({
              recipient: rmId,
              message,
              createdAt: new Date(),
            });
          }
        }

        // ------------------------
        // Notify Team Lead(role: 'TL')
        // ------------------------
        if (employee.teamId) {
          const team = await teamModel.findById(employee.teamId);
          if (team && team.teamLead) {
            const teamLeadId = team.teamLead.toString();
            const teamLeadSocketId = adminSockets.get(teamLeadId);
            if (teamLeadSocketId) {
              // Send real-time notification via socket
              console.log(teamLeadSocketId, "kokkkok");

              io.to(teamLeadSocketId).emit("leave-applied", { message });
              console.log(message, "reporting manager get nottification");
            } else {
              // If RM is offline, create DB notification
              await Notification.create({
                recipient: teamLeadId,
                message,
                createdAt: new Date(),
              });
            }
          }
        }
      }
      res
        .status(updatedShift.statusCode)
        .json({ message: updatedShift.message });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo:Manage Password
  @httpPatch(
    "/changepassword",
    authMiddleware
  )
  async changePassword(req: AuthRequest, res: Response) {
    try {
      const userId = req.user._id;
      console.log(userId);
      const { oldPassword, newPassword } = req.body;
      const user = await this.userService.changePassword(
        userId,
        oldPassword,
        newPassword
      );
      res.status(user.status).json({ message: user.message, data: user.data });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo:Get All employees
  @httpGet('/getallemps',authMiddleware,roleWiseAuthrization('Admin' , 'Admin-Hr' , 'Jr-Hr'))
  async getAllEmployees(req:Request,res:Response)
  {
    try {
          const emps=await this.userService.getAllEmployees(req.query);
          res.status(200).json({message:'Getting all data',data:emps?.data,meta:emps?.meta});
    } catch (error) {
      res.status(500).json({message:'Internal Server Error'});
    }
  }
}
