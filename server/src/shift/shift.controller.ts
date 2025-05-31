import { inject } from "inversify";
import { controller, httpDelete, httpGet, httpPatch, httpPost } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { ShiftService } from "./shift.service";
import { Request ,Response } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { roleWiseAuthrization } from "../middleware/roleWiseAuthrization.middleware";
import { validateDto } from '../middleware/validateDto.middleware';
import { ShiftDto } from "./shift.dto";

@controller('/api/shift')
export class ShiftController{

    constructor(@inject(TYPES.ShiftService) private shiftService:ShiftService){}
     //todo : Create Shift
  @httpPost('/create',validateDto(ShiftDto),authMiddleware,roleWiseAuthrization('admin','admin-hr'))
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
  @httpGet('/getall',authMiddleware,roleWiseAuthrization('admin','admin-hr'))
 async gelAllShift(req: Request, res: Response)
  {
    try {
            const shifts=await this.shiftService.gelAllShift();
            res.status(shifts.code).json({data:shifts.data});
    } catch (error) {
          res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Get Shift By Id
  @httpGet('/getbyid/:id',authMiddleware,roleWiseAuthrization('admin','admin-hr'))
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
  @httpPatch('/update/:id',authMiddleware,roleWiseAuthrization('admin','admin-hr'))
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
  @httpDelete('/delete/:id',authMiddleware,roleWiseAuthrization('admin','admin-hr'))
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

}