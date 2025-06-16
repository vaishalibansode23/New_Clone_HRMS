import { inject } from "inversify";
import {
  controller,
  httpGet,
  httpPatch,
  httpPost,
} from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { LeaveService } from "./leave.service";
import { Request, Response } from "express";
import { authMiddleware, AuthRequest } from "../middleware/auth.middleware";
import { roleWiseAuthrization } from "../middleware/roleWiseAuthrization.middleware";
import { LeaveDto } from "./leave.dto";
import { validateDto } from "../middleware/validateDto.middleware";
import { userModel, user } from '../users/user.model';
import { Notification } from "../sockets/notification.model";
import { LeaveRepo } from "./leave.repo";
import { leaveModel } from "./leave.model";
import { teamModel } from "../team/team.model";

@controller("/api/leave")
export class LeaveController {
  constructor(@inject(TYPES.LeaveService) private leaveService: LeaveService) {}

  //todo:Apply For Leave
  @httpPost(
    "/apply",
    validateDto(LeaveDto),
    authMiddleware,
    roleWiseAuthrization(
      "Admin-Hr",
      "Jr-Hr",
      "Employee",
      "TL",
      "Reporting-Manager"
    )
  )
  async applyForLeave(req: AuthRequest, res: Response) {
    try {
      const { empId, empName, leaveType, day, fromDate, toDate, reason } =
        req.body;
      const userId = req.user._id;
      //console.log(userId,"in controller");
      const leave = await this.leaveService.applyForLeave(
        userId,
        empId,
        empName,
        leaveType,
        day,
        fromDate,
        toDate,
        reason
      );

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

      const message = `${employee.firstName} has applied for ${leaveType} leave from ${fromDate} to ${toDate}.`;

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
      const adminHrs = await userModel.find({ role: "Admin-Hr" }).select("_id");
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

      // console.log(userId,"in controller 1");
      // console.log(leave);
      return res.status(leave.status).json({ message: leave.message });
    } catch (error) {
      return res.status(500).json({ message: "Internal Server Error", error });
    }
  }

  //todo:Update leaveStatus
  @httpPatch(
    "/update/:leaveId",
    authMiddleware,
    roleWiseAuthrization("Admin", "Reporting-Manager")
  )
  async updateLeaveStatus(req: AuthRequest, res: Response) {
    try {
      const { leaveStatus } = req.body;
      const { leaveId } = req.params;
      const userId=req.user._id;
      const updatedLeave = await this.leaveService.updateLeaveStatus(
        leaveStatus,
        leaveId
      );
      //if (updatedLeave.leaveStatus === "Approved") {
        // Get socket and adminSocket map
        const io = req.app.get("io");
        const adminSockets = req.app.get("adminSockets");

        // Fetch the employee to get their reporting manager and name
        const leave = await leaveModel.findById(leaveId);
        const employee = await userModel
          .findById(leave?.userId)
          .select("firstName reportingManager");
        if (!employee) {
          return res.status(404).json({ message: "Employee not found" });
        }

        let message;
        const user=await userModel.findById({_id:userId});
        if (updatedLeave.leaveStatus === "Approved") 
        {
          message = `${employee.firstName} is on ${leave?.leaveType} leave from ${leave?.fromDate} to ${leave?.toDate} <br> Leave Approved By ${user?.firstName}`;
        }
        else
        {
           message = `${employee.firstName}'s ${leave?.leaveType} leave from ${leave?.fromDate} to ${leave?.toDate} has been Rejected By ${user?.firstName}`;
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
        // Notify Team Lead(role: 'TL')
        // ------------------------
        if (employee.teamId && updatedLeave.leaveStatus === "Approved") {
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
        // ------------------------
        // Notify All AdminHrs (role: 'Admin-Hr')
        // ------------------------
       if(updatedLeave.leaveStatus === "Approved")
       {
        const adminHrs = await userModel
          .find({ role: "Admin-Hr" })
          .select("_id");
        for (const adminHr of adminHrs) {
          const adminHrId = adminHr._id.toString();
          const adminHrSocketId = adminSockets.get(adminHrId);

          if (adminHrSocketId) {
            io.to(adminHrSocketId).emit("leave-applied", { message });
            console.log(message, "Admin-Hr get nottification");
          } else {
            await Notification.create({
              recipient: adminHrId,
              message,
              createdAt: new Date(),
            });
          }
        }
      }

        // ------------------------
        // Notify All AdminHrs (role: 'Jr-Hr')
        // ------------------------
        if(updatedLeave.leaveStatus === "Approved")
        {
        const jrHrs = await userModel
          .find({ role: "Jr-Hr" })
          .select("_id");
        for (const jrHr of jrHrs) {
          const jrHrId = jrHr._id.toString();
          const jrHrSocketId = adminSockets.get(jrHrId);

          if (jrHrSocketId) {
            io.to(jrHrSocketId).emit("leave-applied", { message });
            console.log(message, "jrHr get nottification");
          } else {
            await Notification.create({
              recipient: jrHrId,
              message,
              createdAt: new Date(),
            });
          }
        }
      }
      //}
      res.status(updatedLeave.status).json({ message: updatedLeave.message });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo: Get all Approved Leave
  @httpGet("/getall", authMiddleware, roleWiseAuthrization("Admin", "Admin-Hr"))
  async getAllApprovedLeave(req: Request, res: Response) {
    try {
      const approvedLeaves = await this.leaveService.getAllApprovedLeave(
        req.query
      );
      res
        .status(approvedLeaves.status)
        .json({
          message: "Getting all Recordes",
          data: approvedLeaves.data,
          meta: approvedLeaves.meta,
        });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo:Get Approved Leave By EmployeeId
  @httpGet(
    "/getbyempid/:userId",
    authMiddleware,
    roleWiseAuthrization("Admin", "Admin-Hr")
  )
  async getApprovedLeavesByEmployee(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const approvedLeaves =
        await this.leaveService.getApprovedLeavesByEmployee(req.query, userId);
      res
        .status(approvedLeaves.status)
        .json({
          message: "Getting all Recordes",
          data: approvedLeaves.data,
          meta: approvedLeaves.meta,
        });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
}
