import { injectable } from "inversify";
import { Organization } from "../orgnization/orgnization.model";
import { Dept } from "./department.model";

@injectable()
export class DeptRepo{
createDepartment = async (organizationId: string, deptType: string, deptName: string) =>{
        try {
            const isExist=await Organization.findById({_id:organizationId});
            if(isExist)
            {
                const newDept=new Dept({
                    organizationId:isExist._id,
                    deptType,deptName
                });
                const dept= await newDept.save();
                return {status:201,message:'Success',data:dept};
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

  getOneDepartment= async (deptId: string) =>{
      try {
                const dept=await Dept.findById({_id:deptId});
                if(dept)
                {
                    return {code:200,data:dept}
                }
                return {code:404,message:'Department not exist'};
      } catch (error) {
                return {code:500,message:"Internal Server Error"};
      }
    }

    updateDepartment = async (deptId:string,updatedDeptName:string) =>{
      try {
                const updatedData=await Dept.findByIdAndUpdate({_id:deptId},{location:updatedDeptName});
                if(updatedData)
                {
                    return {code:204,message:'updated Successfully'};
                }
                return {code:404,message:'Department not exist'};
      } catch (error) {
            return {code:500,message:"Internal Server Error"};
      }
    }

    deleteDepartment = async(deptId: string) =>{
      try {
                const deletedDept=await Dept.findByIdAndDelete({_id:deptId});
                if(deletedDept)
                {
                      return {code:204,message:'deleted Successfully'};
                }
                return {code:404,message:'Department not exist'};
      } catch (error) {
            return {code:500,message:"Internal Server Error"};
      }
    }


}