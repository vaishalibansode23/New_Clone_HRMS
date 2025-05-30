import { inject, injectable } from "inversify";
import { RoleRepo } from './role.repo';
import { TYPES } from "../inversify/type.inversify";

@injectable()
export class RoleService{
    constructor(@inject(TYPES.RoleRepo) private roleService:RoleRepo){}

     getOneRole = async(roleId: string) =>{
    return this.roleService.getOneRole(roleId);
  };

  gelAllRole = async () => {
    return this.roleService.gelAllRole();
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