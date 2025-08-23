"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleService = void 0;
const inversify_1 = require("inversify");
const designation_repo_1 = require("./designation.repo");
const type_inversify_1 = require("../inversify/type.inversify");
let RoleService = class RoleService {
    constructor(roleRepo) {
        this.roleRepo = roleRepo;
        this.getOneRole = async (roleId) => {
            return this.roleRepo.getOneRole(roleId);
        };
        this.getRolesByDept = async (deptId) => {
            return this.roleRepo.getRolesByDept(deptId);
        };
        this.gelAllRole = async (query) => {
            return this.roleRepo.gelAllRole(query);
        };
        this.updateRole = async (roleId, updatedRoleName, departmentId) => {
            return await this.roleRepo.updateRole(roleId, updatedRoleName, departmentId);
        };
        this.deleteRole = async (roleId) => {
            return await this.roleRepo.deleteRole(roleId);
        };
    }
    createRole(departmentName, roleName) {
        return this.roleRepo.createRole(departmentName, roleName);
    }
    ;
};
exports.RoleService = RoleService;
exports.RoleService = RoleService = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.RoleRepo)),
    __metadata("design:paramtypes", [designation_repo_1.RoleRepo])
], RoleService);
