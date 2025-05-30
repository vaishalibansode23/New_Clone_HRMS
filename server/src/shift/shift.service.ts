import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { ShiftRepo } from './shift.repo';

@injectable()
export class ShiftService{
    constructor(@inject(TYPES.ShiftRepo) private shiftRepo:ShiftRepo){}

      deleteShift = async (shiftId: string) =>{
    return await this.shiftRepo.deleteShift(shiftId);
  };

  updateShift = async (shiftId:string,updatedTime:string) =>{
    return await this.shiftRepo.updateShift(shiftId,updatedTime);
  };
   getOneShift  = async(shiftId: string) =>{
    return this.shiftRepo.getOneShift(shiftId);
  };

  gelAllShift  = async () => {
    return this.shiftRepo.gelAllShift();
  };

  createShift = async (shiftName: string, time: string) => {
    return this.shiftRepo.createShift(shiftName, time);
  };
    
}