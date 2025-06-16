import { injectable } from "inversify";
import { leaveModel } from "./leave.model";
import { ParsedQs } from "qs";
import { queryBuilder } from "../utils/pagination.utils";
import mongoose from "mongoose";

@injectable()
export class LeaveRepo{

    getApprovedLeavesByEmployee = async (query: ParsedQs , userId:string) =>{
    try {
      const paginatedData = await queryBuilder(leaveModel, query, {
      searchFields: ["leaveType"],
      filters: {
        leaveStatus: "Approved",
       userId: new mongoose.Types.ObjectId(userId),
        ...(query.timePeriod === "daily" && {
          fromDate: {
            $gte: new Date(new Date().setHours(0, 0, 0, 0)),
            $lte: new Date(new Date().setHours(23, 59, 59, 999)),
          },
        }),
        ...(query.timePeriod === "weekly" && {
          fromDate: {
            $gte: new Date(new Date().setDate(new Date().getDate() - 7)),
          },
        }),
        ...(query.timePeriod === "monthly" && {
          fromDate: {
            $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
          },
        }),
      },

      allowedSortFields: ["fromDate", "toDate", "createdAt", "leaveType", "empName"],
      defaultSort: "-fromDate"
    });

    // Return only relevant fields
    const transformedData = paginatedData.data.map((leave) => ({
      empName: leave.empName,
      date: leave.date,
      day: leave.day,
      fromDate: leave.fromDate,
      toDate: leave.toDate,
      leaveType: leave.leaveType,
      totalDays: leave.total
    }));

    return {
      status: 200,
      data: transformedData,
      meta: paginatedData.meta
    };
  } catch (error) {
    console.error(error);
    return { status: 500, message: "Internal Server Error" };
  }
    }

    getAllApprovedLeave = async (query: ParsedQs) =>{
    try {
      const paginatedData = await queryBuilder(leaveModel, query, {
      searchFields: ["empName", "leaveType", "reason"],
      filters: {
        leaveStatus: "Approved",
        ...(query.timePeriod === "daily" && {
          fromDate: {
            $gte: new Date(new Date().setHours(0, 0, 0, 0)),
            $lte: new Date(new Date().setHours(23, 59, 59, 999)),
          },
        }),
        ...(query.timePeriod === "weekly" && {
          fromDate: {
            $gte: new Date(new Date().setDate(new Date().getDate() - 7)),
          },
        }),
        ...(query.timePeriod === "monthly" && {
          fromDate: {
            $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
          },
        }),
      },

      allowedSortFields: ["fromDate", "toDate", "createdAt", "leaveType", "empName"],
      defaultSort: "-fromDate"
    });

    // Return only relevant fields
    const transformedData = paginatedData.data.map((leave) => ({
      empName: leave.empName,
      date: leave.date,
      day: leave.day,
      fromDate: leave.fromDate,
      toDate: leave.toDate,
      leaveType: leave.leaveType,
      totalDays: leave.total
    }));

    return {
      status: 200,
      data: transformedData,
      meta: paginatedData.meta
    };
  } catch (error) {
    console.error(error);
    return { status: 500, message: "Internal Server Error" };
  }
};
    updateLeaveStatus = async (leaveStatus: string, leaveId: string) =>{
        try {
            //console.log("data to update",leaveStatus,leaveId)

                const updatedLeave=await leaveModel.findByIdAndUpdate({_id:leaveId},{leaveStatus}, { new: true });
                console.log(updatedLeave?.leaveStatus);
                // const update= await updatedLeave?.save()

                // console.log("after saving",update?.leaveStatus)
                return {status:200,message:'Successfully Updated LeaveStatus',data:updatedLeave};
        } catch (error) {
            return {status:500,message:'Internal Server Error'};
        }
    }

    //todo:Apply For Leave
    applyForLeave = async (userId:string,empId: string, empName: string, leaveType: string, day: string, fromDate: Date, toDate: Date, reason: string , currentMonthBalanceLeave:number , balanceLeaves:number , totalDays:number) =>{
        try {  
            console.log(userId,"in repo");
            const leave=new leaveModel({
                userId,
                empId,
                empName,
                leaveType,
                day,
                fromDate,
                toDate,
                total:totalDays,
                reason,
                date:Date.now(),
                leaveStatus:'Pending',
                currentMonthBalanceLeave:currentMonthBalanceLeave,
                balanceLeaves
            })
            await leave.save();
            return {status:201,message:'Successfully Applied For Leave'}
        } catch (error) {
           return {status:500,message:'Internal Server Error',error} ;
        }
    }
}