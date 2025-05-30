import { controller, httpDelete, httpGet, httpPatch, httpPost } from "inversify-express-utils";
import { Request, Response } from "express";
import { inject } from "inversify";
import { HrService } from "./hr.service";
import { TYPES } from "../inversify/type.inversify";
import { validateDto } from "../middleware/validateDto.middleware";
import { OrganizationDto } from "../orgnization/organization.dto";
import { DeptDto } from "../department/department.dto";
import { RoleDto } from "../role/role.dto";

@controller("/hr")
export class HrController {
  constructor(@inject(TYPES.hrService) private hrService: HrService) {}

  //todo : Create Organization
  @httpPost("/create/organization", validateDto(OrganizationDto))
  async createOrganization(req: Request, res: Response) {
    try {
      const { organizationName, location } = req.body;
      const org = await this.hrService.createOrganization(
        organizationName,
        location
      );
      res.status(org.status).json({ message: org.message });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo:Get All Organizations
  @httpGet('/getall/organization')
 async gelAllOrganization(req: Request, res: Response)
  {
    try {
            const organizations=await this.hrService.gelAllOrganization();
            res.status(organizations.code).json({data:organizations.data});
    } catch (error) {
          res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Get Organization By Id
  @httpGet('/getbyid/organization/:id')
  async getOneOrganization(req: Request, res: Response)
  {
    try {
          const {orgId}=req.params;
          const organization=await this.hrService.getOneOrganization(orgId);
          res.status(organization.code).json({data:organization.data,message:organization.message});
    } catch (error) {
      res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Update Organization
  @httpPatch('/update/organization/:id')
  async updateOrganization(req: Request, res: Response)
  {
    try {
         const {orgId}=req.params; 
         const {updatedLocation}=req.body;
         const updatedOrg=await this.hrService.updateOrganization(orgId,updatedLocation);
        res.status(updatedOrg.code).json({message:updatedOrg.message});
    } catch (error) {
      res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo:Delete Organization
  @httpDelete('/delete/organization')
  async deleteOrganization(req: Request, res: Response)
  {
      try {
        const {orgId}=req.params;
        const deletedOrg=await this.hrService.deleteOrganization(orgId);
        //res.status(deletedOrg.code).json({message:deletedOrg.message});
      } catch (error) {
        res.status(500).json({message:'Internal Server Error'});
      }
  }

  //todo : Create DepartMent
  @httpPost("/create/dept", validateDto(DeptDto))
  async createDepartment(req: Request, res: Response) {
    try {
      const { organizationName, deptType, deptName } = req.body;
      const dept=await this.hrService.createDepartment(
        organizationName,
        deptType,
        deptName
      );
      res.status(201).json({message:'Success',data:dept});
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo:Get All Departments
  @httpGet('/getall/department')
 async gelAllDepartments(req: Request, res: Response)
  {
    try {
            const dept=await this.hrService.gelAllDepartments();
            res.status(dept.code).json({data:dept.data});
    } catch (error) {
          res.status(500).json({message:'Internal Server Error'});
    }
  }

  //todo : Create Role
  @httpPost("/create/role", validateDto(RoleDto))
  async createRole(req: Request, res: Response) {
    try {
      const { departmentName , roleName } = req.body;
      const role=await this.hrService.createRole(
        departmentName,roleName
      );
      res.status(201).json({message:'Success',data:role});
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo : Create Shift
  @httpPost('/create/shift')
  async createShift(req:Request,res:Response)
  {
    try {
      const {shiftName,time}=req.body;
      const shift=await this.hrService.createShift(shiftName,time);
    } catch (error) {
      
    }
  }
}
