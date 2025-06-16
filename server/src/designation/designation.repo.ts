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
        searchFields: ["roleName"],
        filters: {},
        page: Number(query.page),
        limit: Number(query.limit),
        sort: query.sort as string,
        allowedSortFields: [
          "roleName",
          "deptId.deptName",
          "deptId.deptType",
          "deptId.organizationId.location",
          "deptId.organizationId.organizationName",
        ],
        defaultSort: "roleName",
        lookups: [
          // Lookup for deptId
          {
            from: "depts",
            localField: "deptId",
            foreignField: "_id",
            as: "deptId",
            unwind: true,
            projectFields: ["deptName", "deptType", "organizationId"],
          },
          // Nested lookup for deptId.organizationId
          {
            from: "organizations",
            localField: "deptId.organizationId",
            foreignField: "_id",
            as: "deptId.organizationId",
            unwind: true,
            projectFields: ["organizationName", "location"],
          },
        ],
      });
      return { data: paginatedData.data, meta: paginatedData.meta };
    } catch (error) {
      return { status: 500, message: "Internal Server Error" };
    }
  };

  getOneRole = async (roleId: string) => {
    try {
      const role = await Role.findById({ _id: roleId }).populate({
        path: "deptId",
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

  updateRole = async (roleId: string, updatedRoleName: string) => {
    try {
      const updatedData = await Role.findByIdAndUpdate(
        { _id: roleId },
        { location: updatedRoleName }
      );
      if (updatedData) {
        return { code: 204, message: "updated Successfully" };
      }
      return { code: 404, message: "Role not exist" };
    } catch (error) {
      return { code: 500, message: "Internal Server Error" };
    }
  };

  deleteRole = async (roleId: string) => {
    try {
      const deletedRole = await Dept.findByIdAndDelete({ _id: roleId });
      if (deletedRole) {
        return { code: 204, message: "deleted Successfully" };
      }
      return { code: 404, message: "Role not exist" };
    } catch (error) {
      return { code: 500, message: "Internal Server Error" };
    }
  };
}
