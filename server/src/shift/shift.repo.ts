import { injectable } from "inversify";
import { Dept } from "../department/department.model";
import { Role } from "../designation/designation.model";
import { Shift } from "./shift.model";
import { ParsedQs } from "qs";
import { queryBuilder } from "../utils/pagination.utils";
import { shiftRequestModel } from "./shiftRequest.model";

@injectable()
export class ShiftRepo{
  doShiftRequest = async (empId: string, deptName: string, empName: string, oldShift: string, newShift: string, description: string) =>{
    try {
          const newShiftRequest=new shiftRequestModel({
            empId,
            empName,
            deptName,
            oldShift,
            newShift,
            description
          });
          const data=await newShiftRequest.save();
          return {statusCode:200,message:'Successfully applied for shift change request',data:data};
    } catch (error) {
      return {statusCode:500,message:'Internal Server Error'};
    }
  }
    
      createShift = async(shiftName: string, time: string) =>{
          try {
                    const shiftOne=new Shift({
                        shiftName:shiftName,
                        time:time
                    });
                    await shiftOne.save();
                    return {code:200,message:'Success'};
          } catch (error) {
            return {code:500,message:'Internal Server Error',error};
          }
        }
    
        gelAllShift  = async (query:ParsedQs) =>{
        try { 
                    
                    const paginatedData = await queryBuilder(Shift, query, {
                     searchFields: ["time", "shiftName"],
                     sort: query.sort as string,
                     allowedSortFields: ["time", "shiftName"],
                     defaultSort: "time",
                     page: Number(query.page),
                     limit: Number(query.limit),
                     });
                     return {data:paginatedData.data,meta:paginatedData.meta}
          } catch (error) {
                    return {code:500,message:"Internal Server Error",error};
          }
      };
    
      getOneShift = async (shiftId: string) =>{
          try {
                    const shift=await Shift.findById({_id:shiftId});
                    if(shift)
                    {
                        return {code:200,data:shift}
                    }
                    return {code:404,message:'Shift not exist'};
          } catch (error) {
                    return {code:500,message:"Internal Server Error"};
          }
        };
    
        updateShift = async (shiftId:string,updatedTime:string) =>{
          try {
                    const updatedData=await Shift.findByIdAndUpdate({_id:shiftId},{location:updatedTime});
                    if(updatedData)
                    {
                        return {code:204,message:'updated Successfully'};
                    }
                    return {code:404,message:'Shift not exist'};
          } catch (error) {
                return {code:500,message:"Internal Server Error"};
          }
        };
    
       deleteShift = async(shiftId: string) =>{
          try {
                    const deletedShift=await Shift.findByIdAndDelete({_id:shiftId});
                    if(deletedShift)
                    {
                          return {code:204,message:'deleted Successfully'};
                    }
                    return {code:404,message:'Shift not exist'};
          } catch (error) {
                return {code:500,message:"Internal Server Error"};
          }
        };

}