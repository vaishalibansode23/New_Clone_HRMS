import { inject } from "inversify";
import { controller, httpDelete, httpGet, httpPatch, httpPost } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { RoleService } from "./designation.service";
import { validateDto } from "../middleware/validateDto.middleware";
import { RoleDto } from "./designation.dto";
import { Request,Response } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { roleWiseAuthrization } from "../middleware/roleWiseAuthrization.middleware";

@controller('/api/role')
export class RoleController{
    constructor(@inject(TYPES.RoleService) private roleService:RoleService){}

    //todo : Create Role
      @httpPost("/create", validateDto(RoleDto)/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
      async createRole(req: Request, res: Response) {
        try {
          const { departmentId , roleName } = req.body; 
          const role=await this.roleService.createRole(
            departmentId,roleName
          );
          console.log(role?.message);
          console.log(role?.data);
          res.status(201).json({message:'Success',data:role});
        } catch (error) {
          res.status(500).json({ message: "Internal Server Error" });
        }
      }
    
      //todo:Get All Role
      @httpGet('/getall'/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
     async gelAllRole(req: Request, res: Response)
      {
        try { 
                //const {roleName,deptName,deptType,location,organizationName} =req.query;
            const roles = await this.roleService.gelAllRole(req.query);
            res.status(200).json({ message: 'Getting all records', data: roles.data, meta: roles.meta });  
        } catch (error) {
              res.status(500).json({message:'Internal Server Error'});
        }
      }
    
      //todo:Get Role By Id
      @httpGet('/getbyid/:roleId'/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
      async getOneRole(req: Request, res: Response)
      {
        try {
              const {roleId}=req.params;
              const role=await this.roleService.getOneRole(roleId);
              res.status(role.code).json({data:role.data,message:role.message});
        } catch (error) {
          res.status(500).json({message:'Internal Server Error'});
        }
      }
    
       //todo:Update Role
      @httpPatch('/update/:roleId'/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
      async updateRole(req: Request, res: Response)
      {
        try {
             const {roleId}=req.params; 
             const {roleName,departmentId}=req.body;
             const updatedRole=await this.roleService.updateRole(roleId,roleName,departmentId);
             console.log(updatedRole.message);
             console.log(updatedRole.data);
             res.status(updatedRole.code).json({message:updatedRole.message,data:updatedRole.data});
        } catch (error) {
          res.status(500).json({message:'Internal Server Error'});
        }
      }
    
      //todo:Delete Role
      @httpDelete('/delete/:roleId'/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
      async deleteRole(req: Request, res: Response)
      {
          try {
            const {roleId}=req.params;
            const deletedRole=await this.roleService.deleteRole(roleId);
            console.log(deletedRole.message);
            console.log(deletedRole.data);
            res.status(deletedRole.code).json({message:deletedRole.message,data:deletedRole.data});
          } catch (error) {
            res.status(500).json({message:'Internal Server Error'});
          }
      }
    
      //todo:Get Roles By Departments
      @httpGet('/getbydept/:deptId'/*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/)
      async getRolesByDept(req: Request, res: Response)
      {
          try {
                const {deptId}=req.params;
                const roles=await this.roleService.getRolesByDept(deptId);
                res.status(roles.statusCode).json({data:roles.data,message:roles.message});
          } catch (error) {
            res.status(500).json({message:'Internal Server Error'});
          }
      }
    
}