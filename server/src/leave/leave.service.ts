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
applyForLeave = async (
  userId: string,
  empId: string,
  empName: string,
  leaveType: string,
  day: string,
  fromDate: Date,
  toDate: Date,
  reason: string,
  fromDayType: "Full" | "Half" = "Full",  
  toDayType: "Full" | "Half" = "Full"     
) => {
  try {
    const now = new Date();
    const currentMonthNumber = now.getMonth() + 1;
    const lastMonthNumber = currentMonthNumber - 1;

    const defaultMonthlyEntitlement = 1.5;

    // Step 1: Reserved entitlement till last month
    const reservedLeavesUptoLastMonth = lastMonthNumber * defaultMonthlyEntitlement;
    console.log("reservedLeavesUptoLastMonth = ",reservedLeavesUptoLastMonth);
    
    // Step 2: Find total approved leaves (Jan 1 -> end of last month)
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const endOfLastMonth = new Date(now.getFullYear(), lastMonthNumber, 0); // last day prev month
    console.log("endOfLastMonth = ",endOfLastMonth);
    
    const approvedLeavesUptoLastMonth = await leaveModel.find({
      userId,
      leaveStatus: "Approved",
      // leave overlaps with Jan -> end of last month
      fromDate: { $lte: endOfLastMonth },
      toDate: { $gte: startOfYear },
    });

    const totalApprovedLeavesUptoLastMonth = approvedLeavesUptoLastMonth.reduce(
      (sum, leave) => sum + (leave.total || 0),
      0
    );
    console.log("totalApprovedLeavesUptoLastMonth = ",totalApprovedLeavesUptoLastMonth);
    
    let currentMonthBalanceLeave = 0;

    // Step 3: Calculate current month balance
  //   if (totalApprovedLeavesUptoLastMonth >= reservedLeavesUptoLastMonth) {
  //     console.log("inside if block");
      
  //     // Already used all reserved → only current month entitlement
  //     const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  //     const approvedLeavesThisMonth = await leaveModel.find({
  //       userId,
  //       leaveStatus: "Approved",
  //       fromDate: { $lte: now },
  //       toDate: { $gte: startOfCurrentMonth },
  //     });

  //     const usedThisMonth = approvedLeavesThisMonth.reduce(
  //       (sum, leave) => sum + (leave.total || 0),
  //       0
  //     );
  //     console.log("usedThisMonth = ",usedThisMonth);
      
  //     currentMonthBalanceLeave =
  //       usedThisMonth >= defaultMonthlyEntitlement
  //         ? 0
  //         : defaultMonthlyEntitlement - usedThisMonth;
  //   } else {
  //     console.log("inside else block");
  //     // Carry forward balance
  //     const lastMonthBalanceLeave =
  //       reservedLeavesUptoLastMonth - totalApprovedLeavesUptoLastMonth;
  //     currentMonthBalanceLeave = lastMonthBalanceLeave + defaultMonthlyEntitlement;

  //     // Subtract usage of current month
  //     const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  //     console.log("startOfCurrentMonth = ",startOfCurrentMonth);
      
  //     const approvedLeavesThisMonth = await leaveModel.find({
  //       userId,
  //       leaveStatus: "Approved",
  //       $or: [
  //   {
  //     // leave starts this month
  //     fromDate: { $gte: startOfCurrentMonth, $lte: now }
  //   },
  //   {
  //     // leave ends this month
  //     toDate: { $gte: startOfCurrentMonth, $lte: now }
  //   },
  //   {
  //     // leave spans entire month
  //     fromDate: { $lte: startOfCurrentMonth },
  //     toDate: { $gte: now }
  //   }
  // ]
  //       // fromDate: { $gte: startOfCurrentMonth },
  //       // toDate: { $lte: now },
  //     });
  //     console.log("approvedLeavesThisMonth = ",approvedLeavesThisMonth.length);
      
  //     for(const n of approvedLeavesThisMonth)
  //     {
  //         console.log("approvedLeavesThisMonth = ",n);
  //     }
  //     const usedThisMonth = approvedLeavesThisMonth.reduce(
  //       (sum, leave) => sum + (leave.total || 0),
  //       0
  //     );
  //     console.log("usedThisMonth = ",usedThisMonth);
  //     if (usedThisMonth >= currentMonthBalanceLeave) {
  //       currentMonthBalanceLeave = 0;
  //     } else {
  //       currentMonthBalanceLeave -= usedThisMonth;
  //       console.log("currentMonthBalanceLeave = ",currentMonthBalanceLeave);
  //     }
  //   }

  if (totalApprovedLeavesUptoLastMonth >= reservedLeavesUptoLastMonth) {
      // Already used all reserved → only current month entitlement
      const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const endOfCurrentMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

      // Fetch leaves that overlap with the current month
      const approvedLeavesThisMonth = await leaveModel.find({
        userId,
        leaveStatus: "Approved",
        $or: [
          {
            fromDate: { $lte: endOfCurrentMonth },
            toDate: { $gte: startOfCurrentMonth }
          }
        ]
      });

      const usedThisMonth = approvedLeavesThisMonth.reduce(
        (sum, leave) => sum + (leave.total || 0),
        0
      );
      currentMonthBalanceLeave =
        usedThisMonth >= defaultMonthlyEntitlement
          ? 0
          : defaultMonthlyEntitlement - usedThisMonth;
    } else {
      // Carry forward balance
      const lastMonthBalanceLeave =
        reservedLeavesUptoLastMonth - totalApprovedLeavesUptoLastMonth;
      currentMonthBalanceLeave = lastMonthBalanceLeave + defaultMonthlyEntitlement;

      const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const endOfCurrentMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

      // Fetch leaves that overlap with the current month
      const approvedLeavesThisMonth = await leaveModel.find({
        userId,
        leaveStatus: "Approved",
        $or: [
          {
            fromDate: { $lte: endOfCurrentMonth },
            toDate: { $gte: startOfCurrentMonth }
          }
        ]
      });

      const usedThisMonth = approvedLeavesThisMonth.reduce(
        (sum, leave) => sum + (leave.total || 0),
        0
      );
      if (usedThisMonth >= currentMonthBalanceLeave) {
        currentMonthBalanceLeave = 0;
      } else {
        currentMonthBalanceLeave -= usedThisMonth;
      }
    }

    // Step 4: Calculate total leave days applied now
    let totalDays =
      (new Date(toDate).getTime() - new Date(fromDate).getTime()) /
        (1000 * 60 * 60 * 24) +
      1;

    // Adjust for half-days
    if (fromDayType === "Half") {
      totalDays -= 0.5;
    }
    if (toDayType === "Half") {
      totalDays -= 0.5;
    }

    // If still "Half Day" type (single date leave), enforce 0.5
    if (leaveType === "Half Day") {
      totalDays = 0.5;
    }

    // Step 5: Save leave request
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
      totalDays,
      fromDayType,
      toDayType
    );
  } catch (error) {
    console.error(error);
    return { status: 500, message: "Internal Server Error" };
  }
};

  getBalanceLeavesOfEachEmployee = async () => {
    return await this.leaveRepo.getBalanceLeavesOfEachEmployee(); 
  }


}
