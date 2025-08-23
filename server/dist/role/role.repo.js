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
const role_model_1 = require("./role.model");
let RoleRepo = class RoleRepo {
    constructor() {
        this.createRole = async (departmentName, roleName) => {
            try {
                const isExist = await department_model_1.Dept.findById({ _id: departmentName });
                if (isExist) {
                    const newRole = new role_model_1.Role({
                        deptId: isExist._id,
                        roleName
                    });
                    const role = await newRole.save();
                    return { status: 201, message: 'Success', data: role };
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
exports.RoleRepo = RoleRepo;
exports.RoleRepo = RoleRepo = __decorate([
    (0, inversify_1.injectable)()
], RoleRepo);
