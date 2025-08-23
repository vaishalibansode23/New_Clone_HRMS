"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeptRepo = void 0;
const inversify_1 = require("inversify");
const orgnization_model_1 = require("../orgnization/orgnization.model");
const department_model_1 = require("./department.model");
const pagination_utils_1 = require("../utils/pagination.utils");
let DeptRepo = class DeptRepo {
    constructor() {
        this.createDepartment = async (organizationId, deptType, deptName) => {
            try {
                const isExist = await orgnization_model_1.Organization.findById({ _id: organizationId });
                if (isExist) {
                    const newDept = new department_model_1.Dept({
                        organizationId: isExist._id,
                        deptType, deptName
                    });
                    const dept = await newDept.save();
                    return { status: 201, message: 'Success', data: dept };
                }
            }
            catch (error) {
                return { status: 500, message: 'Internal Server Error', error };
            }
        };
        this.gelAllDepartments = async (query) => {
            try {
                const paginatedData = await (0, pagination_utils_1.queryBuilder)(department_model_1.Dept, query, {
                    searchFields: ["deptName", "deptType"],
                    sort: query.sort,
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
                return { data: paginatedData.data, meta: paginatedData.meta };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
        this.getOneDepartment = async (deptId) => {
            try {
                const dept = await department_model_1.Dept.findById({ _id: deptId }).populate({
                    path: 'organizationId',
                    select: 'organizationName location',
                });
                if (dept) {
                    return { code: 200, data: dept };
                }
                return { code: 404, message: 'Department not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.updateDepartment = async (deptId, updatedDeptName) => {
            try {
                const updatedData = await department_model_1.Dept.findByIdAndUpdate({ _id: deptId }, { location: updatedDeptName });
                if (updatedData) {
                    return { code: 204, message: 'updated Successfully' };
                }
                return { code: 404, message: 'Department not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.deleteDepartment = async (deptId) => {
            try {
                const deletedDept = await department_model_1.Dept.findById({ _id: deptId });
                if (deletedDept) {
                    await department_model_1.Dept.deleteOne();
                    return { code: 204, message: 'deleted Successfully' };
                }
                return { code: 404, message: 'Department not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.getDeptByOrganization = async (orgId) => {
            try {
                const depts = await department_model_1.Dept.find({ organizationId: orgId }).select('deptName -_id');
                if (depts.length > 0) {
                    return { code: 200, message: 'Success', data: depts };
                }
                return { code: 404, message: 'Department not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
    }
};
exports.DeptRepo = DeptRepo;
exports.DeptRepo = DeptRepo = __decorate([
    (0, inversify_1.injectable)()
], DeptRepo);
