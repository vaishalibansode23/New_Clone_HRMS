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
import { Notification } from "../sockets/notification.model";

@controller('/api/shift')
export class ShiftController{

    constructor(@inject(TYPES.ShiftService) private shiftService:ShiftService){}
     //todo : Create Shift
  @httpPost('/create',validateDto(ShiftDto)/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
  async createShift(req:Request,res:Response)
  {
    try {
      const {shiftName,time}=req.body;
      const shift=await this.shiftService.createShift(shiftName,time);
      res.status(201).json({message:'Success',data:shift});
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
  @httpGet('/getbyid/:id'/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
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
  @httpPatch('/update/:id'/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
  async updateShift(req: Request, res: Response)
  {
    try {
         const {shiftId}=req.params; 
         const {updatedTime}=req.body;
         const updatedShift=await this.shiftService.updateShift(shiftId,updatedTime);
        res.status(updatedShift.code).json({message:updatedShift.message});
    } catch (error) {
      res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Delete Shift
  @httpDelete('/delete/:id'/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
  async deleteShift(req: Request, res: Response)
  {
      try {
        const {shiftId}=req.params;
        const deletedShift=await this.shiftService.deleteShift(shiftId);
        res.status(deletedShift.code).json({message:deletedShift.message});
      } catch (error) {
        res.status(500).json({message:'Internal Server Error'});
      }
  } 
  
  //todo:Shift Request
  @httpPost('/shiftrequest',authMiddleware,roleWiseAuthrization('Admin-Hr' , 'Jr-Hr' , 'Employee' , 'Reporting-Manager' , 'TL'))
  async doShiftRequest(req: AuthRequest, res: Response)
  {
    try {
      const userId=req.user._id;
      const {empId,deptName,empName,oldShift,newShift,description}=req.body;
      const changedShift=await this.shiftService.doShiftRequest(empId,deptName,empName,oldShift,newShift,description);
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
      const message = `${employee.firstName} has applied for change shift from ${oldShift} to ${newShift}.`;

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
                      res.status(changedShift.statusCode).json({message:changedShift.message,data:changedShift.data});
                    }
      
     catch (error) {
      res.status(500).json({message:'Internal Server Error'});
    }
  }

}