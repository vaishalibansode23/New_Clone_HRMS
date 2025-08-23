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
exports.HrController = void 0;
const inversify_express_utils_1 = require("inversify-express-utils");
const inversify_1 = require("inversify");
const hr_service_1 = require("./hr.service");
const type_inversify_1 = require("../inversify/type.inversify");
const validateDto_middleware_1 = require("../middleware/validateDto.middleware");
const organization_dto_1 = require("./orgnization/organization.dto");
const department_dto_1 = require("./department/department.dto");
const role_dto_1 = require("./role/role.dto");
let HrController = class HrController {
    constructor(hrService) {
        this.hrService = hrService;
    }
    //todo : Create Organization
    async createOrganization(req, res) {
        try {
            const { organizationName, location } = req.body;
            const org = await this.hrService.createOrganization(organizationName, location);
            res.status(org.status).json({ message: org.message });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error", error });
        }
    }
    //todo:Get All Organizations
    async gelAllOrganization(req, res) {
        try {
            const organizations = await this.hrService.gelAllOrganization();
            res.status(organizations.code).json({ data: organizations.data });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Get Organization By Id
    async getOneOrganization(req, res) {
        try {
            const { orgId } = req.params;
            const organization = await this.hrService.getOneOrganization(orgId);
            res.status(organization.code).json({ data: organization.data, message: organization.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Update Organization
    async updateOrganization(req, res) {
        try {
            const { orgId } = req.params;
            const { updatedLocation } = req.body;
            const updatedOrg = await this.hrService.updateOrganization(orgId, updatedLocation);
            res.status(updatedOrg.code).json({ message: updatedOrg.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Delete Organization
    async deleteOrganization(req, res) {
        try {
            const { orgId } = req.params;
            const deletedOrg = await this.hrService.deleteOrganization(orgId);
            res.status(deletedOrg.code).json({ message: deletedOrg.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo : Create DepartMent
    async createDepartment(req, res) {
        try {
            const { organizationName, deptType, deptName } = req.body;
            const dept = await this.hrService.createDepartment(organizationName, deptType, deptName);
            res.status(201).json({ message: 'Success', data: dept });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo:Get All Departments
    async gelAllDepartments(req, res) {
        try {
            const dept = await this.hrService.gelAllDepartments();
            res.status(dept.code).json({ data: dept.data });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Get Department By Id
    async getOneDepartment(req, res) {
        try {
            const { deptId } = req.params;
            const dept = await this.hrService.getOneDepartment(deptId);
            res.status(dept.code).json({ data: dept.data, message: dept.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Update Department
    async updateDepartment(req, res) {
        try {
            const { deptId } = req.params;
            const { updatedDeptName } = req.body;
            const updatedDept = await this.hrService.updateDepartment(deptId, updatedDeptName);
            res.status(updatedDept.code).json({ message: updatedDept.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Delete Department
    async deleteDepartment(req, res) {
        try {
            const { deptId } = req.params;
            const deletedDept = await this.hrService.deleteDepartment(deptId);
            res.status(deletedDept.code).json({ message: deletedDept.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo : Create Role
    async createRole(req, res) {
        try {
            const { departmentName, roleName } = req.body;
            const role = await this.hrService.createRole(departmentName, roleName);
            res.status(201).json({ message: 'Success', data: role });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo:Get All Role
    async gelAllRole(req, res) {
        try {
            const roles = await this.hrService.gelAllRole();
            res.status(roles.code).json({ data: roles.data });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Get Role By Id
    async getOneRole(req, res) {
        try {
            const { roleId } = req.params;
            const role = await this.hrService.getOneRole(roleId);
            res.status(role.code).json({ data: role.data, message: role.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Update Role
    async updateRole(req, res) {
        try {
            const { roleId } = req.params;
            const { updatedRoleName } = req.body;
            const updatedRole = await this.hrService.updateRole(roleId, updatedRoleName);
            res.status(updatedRole.code).json({ message: updatedRole.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Delete Role
    async deleteRole(req, res) {
        try {
            const { roleId } = req.params;
            const deletedRole = await this.hrService.deleteRole(roleId);
            res.status(deletedRole.code).json({ message: deletedRole.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo : Create Shift
    async createShift(req, res) {
        try {
            const { shiftName, time } = req.body;
            const shift = await this.hrService.createShift(shiftName, time);
        }
        catch (error) {
        }
    }
    //todo:Get All Shift
    async gelAllShift(req, res) {
        try {
            const shifts = await this.hrService.gelAllShift();
            res.status(shifts.code).json({ data: shifts.data });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Get Shift By Id
    async getOneShift(req, res) {
        try {
            const { shiftId } = req.params;
            const shift = await this.hrService.getOneShift(shiftId);
            res.status(shift.code).json({ data: shift.data, message: shift.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Update Shift
    async updateShift(req, res) {
        try {
            const { shiftId } = req.params;
            const { updatedTime } = req.body;
            const updatedShift = await this.hrService.updateShift(shiftId, updatedTime);
            res.status(updatedShift.code).json({ message: updatedShift.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Delete Shift
    async deleteShift(req, res) {
        try {
            const { shiftId } = req.params;
            const deletedShift = await this.hrService.deleteShift(shiftId);
            res.status(deletedShift.code).json({ message: deletedShift.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
};
exports.HrController = HrController;
__decorate([
    (0, inversify_express_utils_1.httpPost)("/create/organization", (0, validateDto_middleware_1.validateDto)(organization_dto_1.OrganizationDto)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "createOrganization", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getall/organization'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "gelAllOrganization", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getbyid/organization/:id'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "getOneOrganization", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)('/update/organization/:id'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "updateOrganization", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)('/delete/organization/:id'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "deleteOrganization", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/create/dept", (0, validateDto_middleware_1.validateDto)(department_dto_1.DeptDto)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "createDepartment", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getall/department'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "gelAllDepartments", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getbyid/department/:id'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "getOneDepartment", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)('/update/department/:id'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "updateDepartment", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)('/delete/department/:id'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "deleteDepartment", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/create/role", (0, validateDto_middleware_1.validateDto)(role_dto_1.RoleDto)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "createRole", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getall/role'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "gelAllRole", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getbyid/role/:id'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "getOneRole", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)('/update/role/:id'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "updateRole", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)('/delete/role/:id'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "deleteRole", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)('/create/shift'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "createShift", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getall/shift'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "gelAllShift", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getbyid/shift/:id'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "getOneShift", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)('/update/shift/:id'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "updateShift", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)('/delete/shift/:id'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], HrController.prototype, "deleteShift", null);
exports.HrController = HrController = __decorate([
    (0, inversify_express_utils_1.controller)("/hr"),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.hrController)),
    __metadata("design:paramtypes", [hr_service_1.HrService])
], HrController);
