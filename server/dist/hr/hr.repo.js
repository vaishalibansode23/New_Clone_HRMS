"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HrRepo = void 0;
const inversify_1 = require("inversify");
const orgnization_model_1 = require("./orgnization/orgnization.model");
const department_model_1 = require("./department/department.model");
const role_model_1 = require("./role/role.model");
const shift_model_1 = require("./shift/shift.model");
let HrRepo = class HrRepo {
    constructor() {
        this.deleteOrganization = async (orgId) => {
            try {
                const deletedOrg = await orgnization_model_1.Organization.findByIdAndDelete({ _id: orgId });
                if (deletedOrg) {
                    return { code: 204, message: 'deleted Successfully' };
                }
                return { code: 404, message: 'Organization not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.updateOrganization = async (orgId, updatedLocation) => {
            try {
                const updatedData = await orgnization_model_1.Organization.findByIdAndUpdate({ _id: orgId }, { location: updatedLocation });
                if (updatedData) {
                    return { code: 204, message: 'updated Successfully' };
                }
                return { code: 404, message: 'Organization not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.getOneOrganization = async (orgId) => {
            try {
                const organization = await orgnization_model_1.Organization.findById({ _id: orgId });
                if (organization) {
                    return { code: 200, data: orgnization_model_1.Organization };
                }
                return { code: 404, message: 'Organization not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.gelAllOrganization = async () => {
            try {
                const organizations = await orgnization_model_1.Organization.find();
                return { code: 200, data: organizations };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error", error };
            }
        };
        this.createOrganization = async (organizationName, location) => {
            try {
                const newOrganization = new orgnization_model_1.Organization({ organizationName, location });
                await newOrganization.save();
                return { status: 201, message: 'Success' };
            }
            catch (error) {
                return { status: 500, message: 'Internal Server Error', error };
            }
        };
        this.createDepartment = async (organizationName, deptType, deptName) => {
            try {
                const isExist = await orgnization_model_1.Organization.findById({ _id: organizationName });
                if (isExist) {
                    const newDept = new department_model_1.Dept({
                        organizationId: isExist._id,
                        deptType, deptName
                    });
                    return await newDept.save();
                    //return {status:201,message:'Success'};
                }
            }
            catch (error) {
                return { status: 500, message: 'Internal Server Error', error };
            }
        };
        this.gelAllDepartments = async () => {
            try {
                const depts = await department_model_1.Dept.find();
                return { code: 200, data: depts };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error", error };
            }
        };
        this.getOneDepartment = async (deptId) => {
            try {
                const dept = await department_model_1.Dept.findById({ _id: deptId });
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
                const deletedDept = await department_model_1.Dept.findByIdAndDelete({ _id: deptId });
                if (deletedDept) {
                    return { code: 204, message: 'deleted Successfully' };
                }
                return { code: 404, message: 'Department not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.createShift = async (shiftName, time) => {
            try {
                const shiftOne = new shift_model_1.Shift({
                    shiftName: shiftName,
                    time: time
                });
                await shiftOne.save();
                return { code: 200, message: 'Success' };
            }
            catch (error) {
                return { code: 500, message: 'Internal Server Error', error };
            }
        };
        this.gelAllShift = async () => {
            try {
                const shifts = await shift_model_1.Shift.find();
                return { code: 200, data: shifts };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error", error };
            }
        };
        this.getOneShift = async (shiftId) => {
            try {
                const shift = await shift_model_1.Shift.findById({ _id: shiftId });
                if (shift) {
                    return { code: 200, data: shift };
                }
                return { code: 404, message: 'Shift not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.updateShift = async (shiftId, updatedTime) => {
            try {
                const updatedData = await shift_model_1.Shift.findByIdAndUpdate({ _id: shiftId }, { location: updatedTime });
                if (updatedData) {
                    return { code: 204, message: 'updated Successfully' };
                }
                return { code: 404, message: 'Shift not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.deleteShift = async (shiftId) => {
            try {
                const deletedShift = await shift_model_1.Shift.findByIdAndDelete({ _id: shiftId });
                if (deletedShift) {
                    return { code: 204, message: 'deleted Successfully' };
                }
                return { code: 404, message: 'Shift not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.createRole = async (departmentName, roleName) => {
            try {
                const isExist = await department_model_1.Dept.findById({ _id: departmentName });
                if (isExist) {
                    const newRole = new role_model_1.Role({
                        deptId: isExist._id,
                        roleName
                    });
                    return await newRole.save();
                    //return {status:201,message:'Success'};
                }
            }
            catch (error) {
                return { status: 500, message: 'Internal Server Error', error };
            }
        };
        this.gelAllRole = async () => {
            try {
                const roles = await role_model_1.Role.find();
                return { code: 200, data: roles };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error", error };
            }
        };
        this.getOneRole = async (roleId) => {
            try {
                const role = await role_model_1.Role.findById({ _id: roleId });
                if (role) {
                    return { code: 200, data: role };
                }
                return { code: 404, message: 'Role not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.updateRole = async (roleId, updatedRoleName) => {
            try {
                const updatedData = await role_model_1.Role.findByIdAndUpdate({ _id: roleId }, { location: updatedRoleName });
                if (updatedData) {
                    return { code: 204, message: 'updated Successfully' };
                }
                return { code: 404, message: 'Role not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.deleteRole = async (roleId) => {
            try {
                const deletedRole = await department_model_1.Dept.findByIdAndDelete({ _id: roleId });
                if (deletedRole) {
                    return { code: 204, message: 'deleted Successfully' };
                }
                return { code: 404, message: 'Role not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
    }
};
exports.HrRepo = HrRepo;
exports.HrRepo = HrRepo = __decorate([
    (0, inversify_1.injectable)()
], HrRepo);
