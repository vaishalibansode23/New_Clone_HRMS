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
      @httpPost("/create", validateDto(RoleDto)/*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/)
      async createRole(req: Request, res: Response) {
        try {
          const { deptId , roleName } = req.body; 
          const role=await this.roleService.createRole(
            deptId,roleName
          );
          res.status(201).json({message:'Success',data:role});
        } catch (error) {
          res.status(500).json({ message: "Internal Server Error" });
        }
      }
    
      //todo:Get All Role
      @httpGet('/getall'/*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/)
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
      @httpGet('/getbyid/:id'/*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/)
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
      @httpPatch('/update/:id'/*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/)
      async updateRole(req: Request, res: Response)
      {
        try {
             const {roleId}=req.params; 
             const {updatedRoleName}=req.body;
             const updatedRole=await this.roleService.updateRole(roleId,updatedRoleName);
            res.status(updatedRole.code).json({message:updatedRole.message});
        } catch (error) {
          res.status(500).json({message:'Internal Server Error'});
        }
      }
    
      //todo:Delete Role
      @httpDelete('/delete/:id'/*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/)
      async deleteRole(req: Request, res: Response)
      {
          try {
            const {roleId}=req.params;
            const deletedRole=await this.roleService.deleteRole(roleId);
            res.status(deletedRole.code).json({message:deletedRole.message});
          } catch (error) {
            res.status(500).json({message:'Internal Server Error'});
          }
      }
    

    
}