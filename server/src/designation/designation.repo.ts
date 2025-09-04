import { injectable } from "inversify";
import { Dept } from "../department/department.model";
import { Role } from "./designation.model";
import { ParsedQs } from "qs";
import { queryBuilder } from "../utils/pagination.utils";

@injectable()
export class RoleRepo {
  
  createRole = async (departmentName: string, roleName: string) => {
    try {
      const isExist = await Dept.findById({ _id: departmentName });
      if (isExist) {
        const newRole = new Role({
          departmentId: isExist._id,
          roleName,
        });
        const role = await newRole.save();
        return { status: 201, message: "Success", data: role };
      }
    } catch (error) {
      return { status: 500, message: "Internal Server Error", error };
    }
  };

  gelAllRole = async (query: ParsedQs) => {
    try {
      const paginatedData = await queryBuilder(Role, query, {
        searchFields: ["roleName","department.deptName"],
        filters: {},
        page: Number(query.page),
        limit: Number(query.limit),
        sort: query.sort as string,
        allowedSortFields: [
          "roleName",
          "department.deptName",
          "department.deptType",
          "organization.location",
          "organization.organizationName",
        ],
        defaultSort: "roleName",
        lookups: [
          // Lookup for departmentId
          {
            from: "depts",
            localField: "departmentId",
            foreignField: "_id",
            as: "department",
            unwind: true,
            projectFields: ["deptName", "deptType", "organizationId"],
          },
          // Nested lookup for deptId.organizationId
          {
            from: "organizations",
            localField: "department.organizationId",
            foreignField: "_id",
            as: "organization",
            unwind: true,
            projectFields: ["organizationName", "location"],
          },
        ],
      });
      console.log(paginatedData.data, "In Repo Layer");
      return { data: paginatedData.data, meta: paginatedData.meta };
    } catch (error) {
      return { status: 500, message: "Internal Server Error" };
    }
  };

  getOneRole = async (roleId: string) => {
    try {
      const role = await Role.findById({ _id: roleId }).populate({
        path: "departmentId",
        select: "deptType deptName organizationId", // select dept fields + organization ref
        populate: {
          path: "organizationId",
          select: "organizationName location", // nested populate
        },
      });
      if (role) {
        return { code: 200, data: role };
      }
      return { code: 404, message: "Role not exist" };
    } catch (error) {
      return { code: 500, message: "Internal Server Error" };
    }
  };

  updateRole = async (roleId: string, updatedRoleName: string , departmentId:string) => {
    try {
      const updatedData = await Role.findByIdAndUpdate(
        { _id: roleId },
        { roleName: updatedRoleName , departmentId:departmentId},
        {new:true}
      );
      if (updatedData) {
        return { code: 204, message: "updated Successfully",data:updatedData };
      }
      return { code: 404, message: "Role not exist" };
    } catch (error) {
      return { code: 500, message: "Internal Server Error" };
    }
  };

  deleteRole = async (roleId: string) => {
    try {
      const deletedRole = await Role.findById({ _id: roleId });
      console.log(deletedRole,"In Repo layer")
      if (deletedRole) {
        await deletedRole.deleteOne();
        return { code: 204, message: "deleted Successfully" , data:deletedRole};
      }
      return { code: 404, message: "Role not exist" };
    } catch (error) {
      return { code: 500, message: "Internal Server Error" };
    }
  };

  getRolesByDept = async (deptId: string) =>{
    try {
          const roles=await Role.find({departmentId:deptId}).select('roleName -_id');
          if(roles.length>0)
          {
            return {statusCode:200,message:'Success',data:roles};
          }
          return {statusCode:404,message:'no roles exist'};
    } catch (error) {
      return { statusCode: 500, message: "Internal Server Error", error };
    }
  }

}
