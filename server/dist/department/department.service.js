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
exports.DeptService = void 0;
const inversify_1 = require("inversify");
const type_inversify_1 = require("../inversify/type.inversify");
const department_repo_1 = require("./department.repo");
let DeptService = class DeptService {
    constructor(deptRepo) {
        this.deptRepo = deptRepo;
        this.deleteDepartment = async (deptId) => {
            return await this.deptRepo.deleteDepartment(deptId);
        };
        this.updateDepartment = async (deptId, updatedDeptName) => {
            return await this.deptRepo.updateDepartment(deptId, updatedDeptName);
        };
        this.getOneDepartment = async (deptId) => {
            return this.deptRepo.getOneDepartment(deptId);
        };
        this.getDeptByOrganization = async (orgId) => {
            return await this.deptRepo.getDeptByOrganization(orgId);
        };
        this.gelAllDepartments = async (query) => {
            return await this.deptRepo.gelAllDepartments(query);
        };
        this.createDepartment = async (organizationId, deptType, deptName) => {
            return await this.deptRepo.createDepartment(organizationId, deptType, deptName);
        };
    }
};
exports.DeptService = DeptService;
exports.DeptService = DeptService = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.DeptRepo)),
    __metadata("design:paramtypes", [department_repo_1.DeptRepo])
], DeptService);
