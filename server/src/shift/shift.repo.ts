import { injectable } from "inversify";
import { Dept } from "../department/department.model";
import { Role } from "../role/role.model";
import { Shift } from "./shift.model";

@injectable()
export class ShiftRepo{
    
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
    
        gelAllShift  = async() =>{
        try {
                    const shifts=await Shift.find();
                    return {code:200,data:shifts};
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