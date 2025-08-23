import { inject, injectable } from "inversify";
import { RoleRepo } from './designation.repo';
import { TYPES } from "../inversify/type.inversify";
import { ParsedQs } from "qs";

@injectable()
export class RoleService{
 
    constructor(@inject(TYPES.RoleRepo) private roleRepo:RoleRepo){}

     getOneRole = async(roleId: string) =>{
    return this.roleRepo.getOneRole(roleId);
  };

   getRolesByDept = async (deptId: string) =>{
    return this.roleRepo.getRolesByDept(deptId)
  }
  gelAllRole = async (query: ParsedQs) => {
    return this.roleRepo.gelAllRole(query);
  };

  createRole(departmentName: string, roleName: string) {
    return this.roleRepo.createRole(departmentName, roleName);
  };

  updateRole = async (roleId:string,updatedRoleName:string,departmentId:string) =>{
    return await this.roleRepo.updateRole(roleId,updatedRoleName,departmentId);
  };

  deleteRole = async (roleId: string) =>{
    return await this.roleRepo.deleteRole(roleId);
  }
 

    
}