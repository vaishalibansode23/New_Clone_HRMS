import { injectable } from "inversify";
import { Organization } from '../orgnization/orgnization.model';
import { Dept } from "../department/department.model";
import { Role } from "../role/role.model";
import { Shift } from "../shift/shift.model";

@injectable()
export class HrRepo{
  
    deleteOrganization = async(orgId: string) =>{
      try {
                const deletedOrg=await Organization.findByIdAndDelete({_id:orgId});
                if(deletedOrg)
                {
                      return {code:204,message:'deleted Successfully'};
                }
                return {code:404,message:'Organization not exist'};
      } catch (error) {
            return {code:500,message:"Internal Server Error"};
      }
    }

    updateOrganization= async (orgId: string , updatedLocation:string) =>{
      try {
                const updatedData=await Organization.findByIdAndUpdate({_id:orgId},{location:updatedLocation});
                if(updatedData)
                {
                    return {code:204,message:'updated Successfully'};
                }
                return {code:404,message:'Organization not exist'};
      } catch (error) {
            return {code:500,message:"Internal Server Error"};
      }
    }

    getOneOrganization = async (orgId: string) =>{
      try {
                const organization=await Organization.findById({_id:orgId});
                if(organization)
                {
                    return {code:200,data:Organization}
                }
                return {code:404,message:'Organization not exist'};
      } catch (error) {
                return {code:500,message:"Internal Server Error"};
      }
    }
    gelAllOrganization = async () =>{
      try {
                const organizations=await Organization.find();
                return {code:200,data:organizations};
      } catch (error) {
                return {code:500,message:"Internal Server Error",error};
      }
    }

     createOrganization = async (organizationName:string,location:string) => {
      try {
            const newOrganization=new Organization({organizationName,location});
            await newOrganization.save();
            return {status:201,message:'Success'};
      } catch (error) {
        
        return {status:500,message:'Internal Server Error',error}
      }
    }

    createDepartment = async (organizationName: string, deptType: string, deptName: string) =>{
        try {
            const isExist=await Organization.findById({_id:organizationName});
            if(isExist)
            {
                const newDept=new Dept({
                    organizationId:isExist._id,
                    deptType,deptName
                });
                return await newDept.save();
                //return {status:201,message:'Success'};
            }
        } catch (error) {
             return {status:500,message:'Internal Server Error',error}
        }
    }

    gelAllDepartments = async() =>{
    try {
                const depts=await Dept.find();
                return {code:200,data:depts};
      } catch (error) {
                return {code:500,message:"Internal Server Error",error};
      }
  }

  createShift = async(shiftName: string, time: string) =>{
      try {
                const shiftOne=new Shift({
                    shiftName:'General',
                    time:'9 to 6'
                });
                await shiftOne.save();

                const shiftTwo=new Shift({
                    shiftName:'Second',
                    time:'11 to 8'
                });
                await shiftTwo.save();

                return {code:200,message:'Success'};
      } catch (error) {
        return {code:500,message:'Internal Server Error',error};
      }
    }

    createRole = async (departmentName: string, roleName: string) =>{
        try {
            const isExist=await Dept.findById({_id:departmentName});
            if(isExist)
            {
                const newRole=new Role({
                    deptId:isExist._id,
                    roleName
                });
                return await newRole.save();
                //return {status:201,message:'Success'};
            }
        } catch (error) {
             return {status:500,message:'Internal Server Error',error}
        }   
    }
  
   

}