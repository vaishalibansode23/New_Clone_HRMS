import { inject } from "inversify";
import { controller, httpDelete, httpGet, httpPatch, httpPost } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { ShiftService } from "./shift.service";
import { Request ,Response } from "express";
import { authMiddleware, AuthRequest } from "../middleware/auth.middleware";
import { roleWiseAuthrization } from "../middleware/roleWiseAuthrization.middleware";
import { validateDto } from '../middleware/validateDto.middleware';
import { ShiftDto } from "./shift.dto";
import { userModel } from "../users/user.model";
import { adminSockets } from "../config/adminSockets";
import { Notification } from "../nottification/notification.model";
import { error } from "console";
import { shiftRequestModel } from "./shiftRequest.model";
import { Shift } from "./shift.model";

@controller('/api/shift')
export class ShiftController{

    constructor(@inject(TYPES.ShiftService) private shiftService:ShiftService){}
     //todo : Create Shift
  @httpPost('/create',validateDto(ShiftDto),authMiddleware,roleWiseAuthrization('Admin','Admin-Hr'))
  async createShift(req:Request,res:Response)
  {
    try {
      const {shiftName,fromTime,toTime}=req.body;
      const shift=await this.shiftService.createShift(shiftName,fromTime,toTime);
      console.log(shift.message);
      console.log(shift.data);
      console.log(shift.error);
      res.status(shift.code).json({message:shift.message,data:shift.data,error:shift.error});
    } catch (error) {
      res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Get All Shift
  @httpGet('/getall'/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
 async gelAllShift(req: Request, res: Response)
  {
    try {
            const shifts=await this.shiftService.gelAllShift(req.query);
            res.status(200).json({ message: 'Getting all records', data: shifts.data, meta: shifts.meta });  
    } catch (error) {
          res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Get Shift By Id
  @httpGet('/getbyid/:shiftId'/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
  async getOneShift(req: Request, res: Response)
  {
    try {
          const {shiftId}=req.params;
          const shift=await this.shiftService.getOneShift(shiftId);
          res.status(shift.code).json({data:shift.data,message:shift.message});
    } catch (error) {
      res.status(500).json({message:'Internal Server Error'});
    }
  }
  //todo:Update Shift
  @httpPatch('/update/:shiftId'/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
  async updateShift(req: Request, res: Response)
  {
    try {
         const {shiftId}=req.params; 
         const {fromTime,toTime}=req.body;
         const updatedShift=await this.shiftService.updateShift(shiftId,fromTime,toTime);
         console.log(updatedShift.message);
         console.log(updatedShift.data);
         console.log(updatedShift.error)
        res.status(updatedShift.code).json({message:updatedShift.message , data:updatedShift.data ,error:updatedShift.error});
    } catch (error) {
      console.error("Update Shift Error:", error);
      res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Delete Shift
  @httpDelete('/delete/:shiftId'/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
  async deleteShift(req: Request, res: Response)
  {
      try {
        const {shiftId}=req.params;
        const deletedShift=await this.shiftService.deleteShift(shiftId);
        console.log(deletedShift.message);
        console.log(deletedShift.data);
        res.status(deletedShift.code).json({message:deletedShift.message , data:deletedShift.data});
      } catch (error) {
        res.status(500).json({message:'Internal Server Error'});
      }
  } 
  
  //todo:Shift Request
  @httpPost('/shiftrequest',authMiddleware,roleWiseAuthrization('Admin-Hr' , 'Jr-Hr' , 'Employee' , 'Reporting-Manager' , 'TL'))
  async doShiftRequest(req: AuthRequest, res: Response)
  {
    try {
      console.log("Inside controller layer");
      const userId=req.user._id;
      const {empId,deptName,empName,oldShift,newShift,description}=req.body;
      console.log("Request body",req.body);
      const changedShift=await this.shiftService.doShiftRequest(empId,deptName,empName,oldShift,newShift,description);

      const oldShiftName=await Shift.findById({_id:oldShift});
      const newShiftName=await Shift.findById({_id:newShift});

      // Get socket and adminSocket map
      const io = req.app.get("io");
      const adminSockets = req.app.get("adminSockets"); 
      
     // Fetch the employee to get their reporting manager and name
      const employee = await userModel
        .findById(userId)
        .select("firstName reportingManager");
      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }
      const message = `${employee.firstName} has applied for change shift from ${oldShiftName?.shiftName} to ${newShiftName?.shiftName}.`;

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
                            name:employee.firstName,
                            message,
                            createdAt: new Date(),
                          });
                        }
                      }
                      res.status(changedShift.statusCode).json({message:changedShift.message,data:changedShift.data});
                    }
      
     catch (error) {
      res.status(500).json({message:'Internal Server Error'});
    }
  }

}