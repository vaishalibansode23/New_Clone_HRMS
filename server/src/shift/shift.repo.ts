import { injectable } from "inversify";
import { Dept } from "../department/department.model";
import { Role } from "../designation/designation.model";
import { Shift } from "../shift/shift.model";
import { ParsedQs } from "qs";
import { queryBuilder } from "../utils/pagination.utils";
//import { shiftRequestModel } from "./shiftRequest.model";
import { shiftRequestModel } from "../shift/shiftRequest.model";
import mongoose from "mongoose";

@injectable()
export class ShiftRepo{
  doShiftRequest = async (empId: string, deptName: string, empName: string, oldShift: string, newShift: string, description: string) =>{
    try {
          console.log("Inside repo layer");
          const newShiftRequest=new shiftRequestModel({
            empId,
            empName,
            deptName,
            oldShift,
            newShift,
            description
          });
          console.log("hello1");
          const data=await newShiftRequest.save();
          console.log("hello2")
          return {statusCode:200,message:'Successfully applied for shift change request',data:data};
    } catch (error) {
      return {statusCode:500,message:'Internal Server Error'};
    }
  }
    
      createShift = async(shiftName: string, fromTime:string ,toTime:string) =>{
          try {
                    const shiftOne=new Shift({
                        shiftName,
                        fromTime,
                        toTime
                    });
                    await shiftOne.save();
                    return {code:201,message:'Success',data:shiftOne};
          } catch (error) {
            return {code:500,message:'Internal Server Error',error};
          }
        }
    
        gelAllShift  = async (query:ParsedQs) =>{
        try { 
                    
                    const paginatedData = await queryBuilder(Shift, query, {
                     searchFields: ["shiftName"],
                     sort: query.sort as string,
                     allowedSortFields: ["shiftName"],
                     defaultSort: "shiftName",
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
    
        updateShift = async (shiftId:string,fromTime:string , toTime:string) =>{
          try {

                    console.log("Hello Repo layer")
                  //   if (!mongoose.Types.ObjectId.isValid(shiftId)) {
                  //   return { code: 400, message: 'Invalid Shift ID', data: null };
                  // }
                    const updatedData=await Shift.findByIdAndUpdate(shiftId , {fromTime:fromTime , toTime:toTime}, {new:true});
                    console.log("Is error here 2")
                    if(updatedData)
                    {
                        return {code:204,message:'updated Successfully', data:updatedData};
                    }
                    return {code:404,message:'Shift not exist'};
          } catch (error) {
                return {code:500,message:"Internal Server Error",error:error};
          }

        };
    
       deleteShift = async(shiftId: string) =>{
          try {
                    const deletedShift=await Shift.findByIdAndDelete({_id:shiftId});
                    if(deletedShift)
                    {
                          return {code:204,message:'deleted Successfully', data:deletedShift};
                    }
                    return {code:404,message:'Shift not exist'};
          } catch (error) {
                return {code:500,message:"Internal Server Error"};
          }
        };

}