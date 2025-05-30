import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { DeptRepo } from "./department.repo";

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

  gelAllDepartments=async() =>{
    return await this.deptRepo.gelAllDepartments();
  }

  createDepartment = async (
    organizationName: string,
    deptType: string,
    deptName: string
  ) => {
    return await this.deptRepo.createDepartment(
      organizationName,
      deptType,
      deptName
    );
  };

}