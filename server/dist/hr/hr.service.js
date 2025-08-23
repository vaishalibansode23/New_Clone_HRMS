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
exports.HrService = void 0;
const inversify_1 = require("inversify");
const inversify_2 = require("inversify");
const hr_repo_1 = require("./hr.repo");
const type_inversify_1 = require("../inversify/type.inversify");
let HrService = class HrService {
    constructor(hrRepo) {
        this.hrRepo = hrRepo;
        this.deleteOrganization = async (orgId) => {
            return await this.hrRepo.deleteOrganization(orgId);
        };
        this.updateOrganization = async (orgId, updatedLocation) => {
            return await this.hrRepo.updateOrganization(orgId, updatedLocation);
        };
        this.getOneOrganization = async (orgId) => {
            return this.hrRepo.getOneOrganization(orgId);
        };
        this.gelAllOrganization = async () => {
            return this.hrRepo.gelAllOrganization();
        };
        this.createOrganization = async (organizationName, location) => {
            return await this.hrRepo.createOrganization(organizationName, location);
        };
        this.deleteDepartment = async (deptId) => {
            return await this.hrRepo.deleteDepartment(deptId);
        };
        this.updateDepartment = async (deptId, updatedDeptName) => {
            return await this.hrRepo.updateDepartment(deptId, updatedDeptName);
        };
        this.getOneDepartment = async (deptId) => {
            return this.hrRepo.getOneDepartment(deptId);
        };
        this.gelAllDepartments = async () => {
            return await this.hrRepo.gelAllDepartments();
        };
        this.createDepartment = async (organizationName, deptType, deptName) => {
            return await this.hrRepo.createDepartment(organizationName, deptType, deptName);
        };
        this.deleteShift = async (shiftId) => {
            return await this.hrRepo.deleteShift(shiftId);
        };
        this.updateShift = async (shiftId, updatedTime) => {
            return await this.hrRepo.updateShift(shiftId, updatedTime);
        };
        this.getOneShift = async (shiftId) => {
            return this.hrRepo.getOneShift(shiftId);
        };
        this.gelAllShift = async () => {
            return this.hrRepo.gelAllShift();
        };
        this.createShift = async (shiftName, time) => {
            return this.hrRepo.createShift(shiftName, time);
        };
        this.getOneRole = async (roleId) => {
            return this.hrRepo.getOneRole(roleId);
        };
        this.gelAllRole = async () => {
            return this.hrRepo.gelAllRole();
        };
        this.updateRole = async (roleId, updatedRoleName) => {
            return await this.hrRepo.updateRole(roleId, updatedRoleName);
        };
        this.deleteRole = async (roleId) => {
            return await this.hrRepo.deleteRole(roleId);
        };
    }
    createRole(departmentName, roleName) {
        return this.hrRepo.createRole(departmentName, roleName);
    }
    ;
};
exports.HrService = HrService;
exports.HrService = HrService = __decorate([
    (0, inversify_2.injectable)(),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.hrRepo)),
    __metadata("design:paramtypes", [hr_repo_1.HrRepo])
], HrService);
