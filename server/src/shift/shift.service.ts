import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { ShiftRepo } from './shift.repo';
import { ParsedQs } from 'qs';

@injectable()
export class ShiftService{
  
    constructor(@inject(TYPES.ShiftRepo) private shiftRepo:ShiftRepo){}

    doShiftRequest = async (empId:string,deptName:string,empName:string,oldShift:string,newShift:string,description:string) =>{
    return await this.shiftRepo.doShiftRequest(empId,deptName,empName,oldShift,newShift,description);
  }
      deleteShift = async (shiftId: string) =>{
    return await this.shiftRepo.deleteShift(shiftId);
  };

  updateShift = async (shiftId:string,updatedTime:string) =>{
    return await this.shiftRepo.updateShift(shiftId,updatedTime);
  };
   getOneShift  = async(shiftId: string) =>{
    return this.shiftRepo.getOneShift(shiftId);
  };

  gelAllShift  = async (query:ParsedQs) => {
    return this.shiftRepo.gelAllShift(query);
  };

  createShift = async (shiftName: string, time: string) => {
    return this.shiftRepo.createShift(shiftName, time);
  };
    
}