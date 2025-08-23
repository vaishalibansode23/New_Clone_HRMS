import { inject } from "inversify";
import { controller, httpDelete, httpGet, httpPatch, httpPost } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { DeptService } from "./department.service";
import { validateDto } from "../middleware/validateDto.middleware";
import { DeptDto } from "./department.dto";
import { Request ,Response } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { roleWiseAuthrization } from "../middleware/roleWiseAuthrization.middleware";

@controller('/api/dept')
export class DeptController{
constructor(@inject(TYPES.DeptService) private deptService:DeptService){}

//todo : Create DepartMent
  @httpPost("/create", validateDto(DeptDto)/*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/)
  async createDepartment(req: Request, res: Response) {
    try {
      const { organizationId, deptType, deptName } = req.body;
      const dept=await this.deptService.createDepartment(
        organizationId,
        deptType,
        deptName
      );
      res.status(201).json({message:'Success',data:dept});
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error",error });
    }
  }

  //todo:Get All Departments
  @httpGet('/getall'/*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/)
 async gelAllDepartments(req: Request, res: Response)
  {
    try {
            const dept=await this.deptService.gelAllDepartments(req.query);
            res.status(200).json({ message: 'Getting all records', data: dept.data, meta: dept.meta });  
    } catch (error) {
          res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Get Department By Id
  @httpGet('/getbyid/:deptId'/*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/)
  async getOneDepartment(req: Request, res: Response)
  {
    try {
          const {deptId}=req.params;
          const dept=await this.deptService.getOneDepartment(deptId);
          res.status(dept.code).json({data:dept.data,message:dept.message});
    } catch (error) {
      res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Update Department
  @httpPatch('/update/:deptId'/*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/)
  async updateDepartment(req: Request, res: Response)
  {
    try {
         const {deptId}=req.params; 
         const {updatedDeptName}=req.body;
         const updatedDept=await this.deptService.updateDepartment(deptId,updatedDeptName);
        res.status(updatedDept.code).json({message:updatedDept.message});
    } catch (error) {
      res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Delete Department
  @httpDelete('/delete/:deptId'/*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/)
  async deleteDepartment(req: Request, res: Response)
  {
      try {
        const {deptId}=req.params;
        const deletedDept=await this.deptService.deleteDepartment(deptId);
        res.status(deletedDept.code).json({message:deletedDept.message});
      } catch (error) {
        res.status(500).json({message:'Internal Server Error'});
      }
  }

//todo:Get Department By OrganizationId
@httpGet('/getbyorg/:orgId/'/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
async getDeptByOrganization(req: Request, res: Response)
{
  try {
        const {orgId}=req.params;
          const depts=await this.deptService.getDeptByOrganization(orgId);
          console.log(depts.message,"in dept controller getbyorganization api")
          res.status(depts.code).json({data:depts.data,message:depts.message});
  } catch (error) {
    res.status(500).json({message:'Internal Server Error'});
  }
}

}