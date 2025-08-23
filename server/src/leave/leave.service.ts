import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { LeaveRepo } from "./leave.repo";
import { leaveModel } from "./leave.model";
import { ParsedQs } from "qs";

@injectable()
export class LeaveService {
  constructor(@inject(TYPES.LeaveRepo) private leaveRepo: LeaveRepo) {}

  getAllPendingLeaves = async (query: ParsedQs) => {
    return await this.leaveRepo.getAllPendingLeaves(query);
  };

  getApprovedLeavesByEmployee = async (query: ParsedQs, userId: string) => {
    return await this.leaveRepo.getApprovedLeavesByEmployee(query, userId);
  };

  getAllApprovedLeave = async (query: ParsedQs) => {
    return await this.leaveRepo.getAllApprovedLeave(query);
  };

  updateLeaveStatus = async (leaveStatus: string, leaveId: string) => {
    try {
      const updatedLeave = await this.leaveRepo.updateLeaveStatus(
        leaveStatus,
        leaveId
      );

      let currentMonthBalanceLeave =
        updatedLeave.data?.currentMonthBalanceLeave ?? 0;
      console.log(updatedLeave.data?.leaveStatus, ",,,,,,");

      if (updatedLeave.data?.leaveStatus === "Approved") {
        console.log("currentMonthBalanceLeave",currentMonthBalanceLeave);
        
        if (currentMonthBalanceLeave > 0) {
            console.log("inside if block");
            
          if (updatedLeave.data.total >= currentMonthBalanceLeave) {
            currentMonthBalanceLeave = 0;
          } 
          else{
            console.log("inside else block inner");
            
            currentMonthBalanceLeave =
            currentMonthBalanceLeave - updatedLeave.data.total;
          }
        } 
        else {
            return {
        status: updatedLeave.status,
        message: updatedLeave.message,
        leaveStatus: updatedLeave.data?.leaveStatus,
      };
     }
        console.log("currentMonthBalanceLeave",currentMonthBalanceLeave);

        const updatedData = await leaveModel.findByIdAndUpdate(
          { _id: updatedLeave.data._id },
          {
            currentMonthBalanceLeave: currentMonthBalanceLeave,
            leaveStatus: updatedLeave.data.leaveStatus,
          },
          {
            new: true,
            runValidators: true,
          }
        );
        console.log(updatedData);
      }
      return {
        status: updatedLeave.status,
        message: updatedLeave.message,
        leaveStatus: updatedLeave.data?.leaveStatus,
      };
    } catch (error) {
      return { status: 500, message: "Internal Server Error" };
    }
  };

  //TODO:New Logic for Balance Leave

  // TODO: Apply For Leave
  applyForLeave = async (
    userId: string,
    empId: string,
    empName: string,
    leaveType: string,
    day: string,
    fromDate: Date,
    toDate: Date,
    reason: string
  ) => {
    try {
      const now = new Date();
      const currentMonthNumber = now.getMonth() + 1; // e.g., August=8
      const lastMonthNumber = currentMonthNumber - 1; // July=7

      const defaultMonthlyEntitlement = 1.5;

      // Step 1: Calculate reserved leaves upto last month
      const reservedLeavesUptoLastMonth =
        lastMonthNumber * defaultMonthlyEntitlement;

        console.log("reservedLeavesUptoLastMonth",reservedLeavesUptoLastMonth);
        

      // Step 2: Find total approved leaves from Jan 1 to end of last month
      const startOfYear = new Date(now.getFullYear(), 0, 1); // Jan 1
      const endOfLastMonth = new Date(now.getFullYear(), lastMonthNumber, 0); // last day of last month

      const approvedLeavesUptoLastMonth = await leaveModel.find({
        empId,
        leaveStatus: "Approved",
        $or: [
          { fromDate: { $gte: startOfYear, $lte: endOfLastMonth } },
          { toDate: { $gte: startOfYear, $lte: endOfLastMonth } },
        ],
      });
      const totalApprovedLeavesUptoLastMonth =
        approvedLeavesUptoLastMonth.length;
      console.log("totalApprovedLeavesUptoLastMonth",totalApprovedLeavesUptoLastMonth);
      
      let currentMonthBalanceLeave = 0;

      // Step 3: Check if employee has already used all reserved leaves upto last month
      if (totalApprovedLeavesUptoLastMonth >= reservedLeavesUptoLastMonth) {
        console.log("inside if block");
        
        // Already used all → only check current month
        const startOfCurrentMonth = new Date(
          now.getFullYear(),
          now.getMonth(),
          1
        );
        const approvedLeavesThisMonth = await leaveModel.find({
          empId,
          leaveStatus: "Approved",
          $or: [
            { fromDate: { $gte: startOfCurrentMonth, $lte: now } },
            { toDate: { $gte: startOfCurrentMonth, $lte: now } },
          ],
        });
        const usedThisMonth = approvedLeavesThisMonth.length;
        console.log("usedThisMonth",usedThisMonth);
        
        if (usedThisMonth >= defaultMonthlyEntitlement) {
          currentMonthBalanceLeave = 0;
        } else {
          currentMonthBalanceLeave = defaultMonthlyEntitlement - usedThisMonth;
        }
      } else {

        console.log("inside else block");
        
        // There is carry forward leave
        const lastMonthBalanceLeave =
          reservedLeavesUptoLastMonth - totalApprovedLeavesUptoLastMonth;
         currentMonthBalanceLeave =
          lastMonthBalanceLeave + defaultMonthlyEntitlement;

          console.log("currentMonthBalanceLeave",currentMonthBalanceLeave);
          
        // Find approved leaves in current month
        const startOfCurrentMonth = new Date(
          now.getFullYear(),
          now.getMonth(),
          1
        );
        const approvedLeavesThisMonth = await leaveModel.find({
          empId,
          leaveStatus: "Approved",
          $or: [
            { fromDate: { $gte: startOfCurrentMonth, $lte: now } },
            { toDate: { $gte: startOfCurrentMonth, $lte: now } },
          ],
        });
        let totalNoOfUsedLeavesThismonth;
        for(const n of approvedLeavesThisMonth)
        {
            totalNoOfUsedLeavesThismonth=n.total
            console.log("approvedLeavesThisMonth",n);
        }
 
        console.log("usedThisMonth",totalNoOfUsedLeavesThismonth);
        
        // Adjust balance
        if(totalNoOfUsedLeavesThismonth)
          {
        if (totalNoOfUsedLeavesThismonth >= currentMonthBalanceLeave) {
          currentMonthBalanceLeave = 0;
        } else {
          currentMonthBalanceLeave -= totalNoOfUsedLeavesThismonth;
          console.log("currentMonthBalanceLeave",currentMonthBalanceLeave);
          
        }
      }
      }
      const totalDays =
        Math.ceil(
          (new Date(toDate).getTime() - new Date(fromDate).getTime()) /
            (1000 * 60 * 60 * 24)
        ) + 1;

      // Step 6: Call repo to save leave
      return await this.leaveRepo.applyForLeave(
        userId,
        empId,
        empName,
        leaveType,
        day,
        fromDate,
        toDate,
        reason,
        currentMonthBalanceLeave,
        //balanceLeaves,
        totalDays
      );
    } catch (error) {
      console.error(error); // optional: log the error
      return { status: 500, message: "Internal Server Error" };
    }
  };

  getBalanceLeavesOfEachEmployee = async () => {
    return await this.leaveRepo.getBalanceLeavesOfEachEmployee(); 
  }


}
