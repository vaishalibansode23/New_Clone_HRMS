import { inject, injectable } from "inversify";
import { RoleRepo } from './designation.repo';
import { TYPES } from "../inversify/type.inversify";
import { ParsedQs } from "qs";

@injectable()
export class RoleService{
    constructor(@inject(TYPES.RoleRepo) private roleService:RoleRepo){}

     getOneRole = async(roleId: string) =>{
    return this.roleService.getOneRole(roleId);
  };

  gelAllRole = async (query: ParsedQs) => {
    return this.roleService.gelAllRole(query);
  };

  createRole(departmentName: string, roleName: string) {
    return this.roleService.createRole(departmentName, roleName);
  };

  updateRole = async (roleId:string,updatedRoleName:string) =>{
    return await this.roleService.updateRole(roleId,updatedRoleName);
  };

  deleteRole = async (roleId: string) =>{
    return await this.roleService.deleteRole(roleId);
  }
 
    
}