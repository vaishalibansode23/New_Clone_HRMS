import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { DeptRepo } from "./department.repo";
import { ParsedQs } from "qs";

@injectable()
export class DeptService{
constructor(@inject(TYPES.DeptRepo) private deptRepo:DeptRepo){}
deleteDepartment = async (deptId: string) =>{
    return await this.deptRepo.deleteDepartment(deptId);
  }

  updateDepartment= async (deptId:string,updatedDeptName:string) =>{
    return await this.deptRepo.updateDepartment(deptId,updatedDeptName);
  }

  getOneDepartment = async(deptId: string) =>{
    return this.deptRepo.getOneDepartment(deptId);
  }

  getDeptByOrganization = async (orgId: string) =>{
    return await this.deptRepo.getDeptByOrganization(orgId);
  }
  
  gelAllDepartments=async(query:ParsedQs) =>{
    return await this.deptRepo.gelAllDepartments(query);
  }

  createDepartment = async (
    organizationId: string,
    deptType: string,
    deptName: string
  ) => {
    return await this.deptRepo.createDepartment(
      organizationId,
      deptType,
      deptName
    );
  };

}