import { injectable } from "inversify";
import { Dept } from "../department/department.model";
import { Role } from "./role.model";

@injectable()
export class RoleRepo{
    createRole = async (departmentName: string, roleName: string) =>{
            try {
                const isExist=await Dept.findById({_id:departmentName});
                if(isExist)
                {
                    const newRole=new Role({
                        deptId:isExist._id,
                        roleName
                    });
                    const role=await newRole.save();
                    return {status:201,message:'Success',data:role};
                }
            } catch (error) {
                 return {status:500,message:'Internal Server Error',error}
            }   
        };
    
        gelAllRole = async() =>{
        try {
                    const roles=await Role.find();
                    return {code:200,data:roles};
          } catch (error) {
                    return {code:500,message:"Internal Server Error",error};
          }
      };
    
      getOneRole = async (roleId: string) =>{
          try {
                    const role=await Role.findById({_id:roleId});
                    if(role)
                    {
                        return {code:200,data:role}
                    }
                    return {code:404,message:'Role not exist'};
          } catch (error) {
                    return {code:500,message:"Internal Server Error"};
          }
        };
    
        updateRole = async (roleId:string,updatedRoleName:string) =>{
          try {
                    const updatedData=await Role.findByIdAndUpdate({_id:roleId},{location:updatedRoleName});
                    if(updatedData)
                    {
                        return {code:204,message:'updated Successfully'};
                    }
                    return {code:404,message:'Role not exist'};
          } catch (error) {
                return {code:500,message:"Internal Server Error"};
          }
        };
      
       deleteRole = async(roleId: string) =>{
          try {
                    const deletedRole=await Dept.findByIdAndDelete({_id:roleId});
                    if(deletedRole)
                    {
                          return {code:204,message:'deleted Successfully'};
                    }
                    return {code:404,message:'Role not exist'};
          } catch (error) {
                return {code:500,message:"Internal Server Error"};
          }
        };
    
    
}