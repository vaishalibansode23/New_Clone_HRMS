import { injectable } from "inversify";
import { Organization } from "../orgnization/orgnization.model";
import { Dept } from "./department.model";
import { ParsedQs } from "qs";
import { queryBuilder } from '../utils/pagination.utils'; 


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

    gelAllDepartments = async(query:ParsedQs) =>{
      try {

                const paginatedData = await queryBuilder(Dept, query, {
                searchFields: ["deptName", "deptType"],
                sort: query.sort as string,
                allowedSortFields: ["organization.location", "deptType", "deptName"],
                defaultSort: "deptName",
                page: Number(query.page),
                limit: Number(query.limit),
                lookups: [
                  {
                    from: "organizations",
                    localField: "organizationId",
                    foreignField: "_id",
                    as: "organization",
                    unwind: true,
                    projectFields: ["location", "organizationName"],
                  },
                ],
              });
              return {data:paginatedData.data,meta:paginatedData.meta}
          } catch (error) {
            return { status: 500, message: "Internal Server Error" };
          }
  }

  getOneDepartment= async (deptId: string) =>{
      try {
                const dept=await Dept.findById({_id:deptId}).populate({
                path: 'organizationId',
                select: 'organizationName location',
              });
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
                const deletedDept=await Dept.findById({_id:deptId});
                if(deletedDept)
                {      
                    await Dept.deleteOne()
                      return {code:204,message:'deleted Successfully'};
                }
                return {code:404,message:'Department not exist'};
      } catch (error) {
            return {code:500,message:"Internal Server Error"};
      }
    }

    getDeptByOrganization = async (orgId: string) =>{
      try {
            const depts=await Dept.find({organizationId:orgId}).select('deptName -_id');
            if(depts.length>0)
                {
                    return {code:200,message:'Success',data:depts};
                }
                return {code:404,message:'Department not exist'};
      } catch (error) {
                return {code:500,message:"Internal Server Error"};
      }
   }

}