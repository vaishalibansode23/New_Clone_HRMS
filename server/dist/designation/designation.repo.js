"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleRepo = void 0;
const inversify_1 = require("inversify");
const department_model_1 = require("../department/department.model");
const designation_model_1 = require("./designation.model");
const pagination_utils_1 = require("../utils/pagination.utils");
let RoleRepo = class RoleRepo {
    constructor() {
        this.createRole = async (departmentName, roleName) => {
            try {
                const isExist = await department_model_1.Dept.findById({ _id: departmentName });
                if (isExist) {
                    const newRole = new designation_model_1.Role({
                        departmentId: isExist._id,
                        roleName,
                    });
                    const role = await newRole.save();
                    return { status: 201, message: "Success", data: role };
                }
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error", error };
            }
        };
        this.gelAllRole = async (query) => {
            try {
                const paginatedData = await (0, pagination_utils_1.queryBuilder)(designation_model_1.Role, query, {
                    searchFields: ["roleName", "departmentId.deptName"],
                    filters: {},
                    page: Number(query.page),
                    limit: Number(query.limit),
                    sort: query.sort,
                    allowedSortFields: [
                        "roleName",
                        "departmentId.deptName",
                        "departmentId.deptType",
                        "departmentId.organizationId.location",
                        "departmentId.organizationId.organizationName",
                    ],
                    defaultSort: "roleName",
                    lookups: [
                        // Lookup for departmentId
                        {
                            from: "depts",
                            localField: "departmentId",
                            foreignField: "_id",
                            as: "departmentId",
                            unwind: true,
                            projectFields: ["deptName", "deptType", "organizationId"],
                        },
                        // Nested lookup for deptId.organizationId
                        {
                            from: "organizations",
                            localField: "departmentId.organizationId",
                            foreignField: "_id",
                            as: "departmentId.organizationId",
                            unwind: true,
                            projectFields: ["organizationName", "location"],
                        },
                    ],
                });
                return { data: paginatedData.data, meta: paginatedData.meta };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
        this.getOneRole = async (roleId) => {
            try {
                const role = await designation_model_1.Role.findById({ _id: roleId }).populate({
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
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.updateRole = async (roleId, updatedRoleName, departmentId) => {
            try {
                const updatedData = await designation_model_1.Role.findByIdAndUpdate({ _id: roleId }, { roleName: updatedRoleName, departmentId: departmentId }, { new: true });
                if (updatedData) {
                    return { code: 204, message: "updated Successfully", data: updatedData };
                }
                return { code: 404, message: "Role not exist" };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.deleteRole = async (roleId) => {
            try {
                const deletedRole = await designation_model_1.Role.findById({ _id: roleId });
                console.log(deletedRole, "In Repo layer");
                if (deletedRole) {
                    await deletedRole.deleteOne();
                    return { code: 204, message: "deleted Successfully", data: deletedRole };
                }
                return { code: 404, message: "Role not exist" };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.getRolesByDept = async (deptId) => {
            try {
                const roles = await designation_model_1.Role.find({ departmentId: deptId }).select('roleName -_id');
                if (roles.length > 0) {
                    return { statusCode: 200, message: 'Success', data: roles };
                }
                return { statusCode: 404, message: 'no roles exist' };
            }
            catch (error) {
                return { statusCode: 500, message: "Internal Server Error", error };
            }
        };
    }
};
exports.RoleRepo = RoleRepo;
exports.RoleRepo = RoleRepo = __decorate([
    (0, inversify_1.injectable)()
], RoleRepo);
