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
exports.RoleController = void 0;
const inversify_1 = require("inversify");
const inversify_express_utils_1 = require("inversify-express-utils");
const type_inversify_1 = require("../inversify/type.inversify");
const designation_service_1 = require("./designation.service");
const validateDto_middleware_1 = require("../middleware/validateDto.middleware");
const designation_dto_1 = require("./designation.dto");
let RoleController = class RoleController {
    constructor(roleService) {
        this.roleService = roleService;
    }
    //todo : Create Role
    async createRole(req, res) {
        try {
            const { departmentId, roleName } = req.body;
            const role = await this.roleService.createRole(departmentId, roleName);
            console.log(role === null || role === void 0 ? void 0 : role.message);
            console.log(role === null || role === void 0 ? void 0 : role.data);
            res.status(201).json({ message: 'Success', data: role });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo:Get All Role
    async gelAllRole(req, res) {
        try {
            //const {roleName,deptName,deptType,location,organizationName} =req.query;
            const roles = await this.roleService.gelAllRole(req.query);
            res.status(200).json({ message: 'Getting all records', data: roles.data, meta: roles.meta });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Get Role By Id
    async getOneRole(req, res) {
        try {
            const { roleId } = req.params;
            const role = await this.roleService.getOneRole(roleId);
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
            const { roleName, departmentId } = req.body;
            const updatedRole = await this.roleService.updateRole(roleId, roleName, departmentId);
            console.log(updatedRole.message);
            console.log(updatedRole.data);
            res.status(updatedRole.code).json({ message: updatedRole.message, data: updatedRole.data });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Delete Role
    async deleteRole(req, res) {
        try {
            const { roleId } = req.params;
            const deletedRole = await this.roleService.deleteRole(roleId);
            console.log(deletedRole.message);
            console.log(deletedRole.data);
            res.status(deletedRole.code).json({ message: deletedRole.message, data: deletedRole.data });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Get Roles By Departments
    async getRolesByDept(req, res) {
        try {
            const { deptId } = req.params;
            const roles = await this.roleService.getRolesByDept(deptId);
            res.status(roles.statusCode).json({ data: roles.data, message: roles.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
};
exports.RoleController = RoleController;
__decorate([
    (0, inversify_express_utils_1.httpPost)("/create", (0, validateDto_middleware_1.validateDto)(designation_dto_1.RoleDto) /*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "createRole", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getall' /*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "gelAllRole", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getbyid/:roleId' /*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "getOneRole", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)('/update/:roleId' /*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "updateRole", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)('/delete/:roleId' /*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "deleteRole", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getbydept/:deptId' /*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "getRolesByDept", null);
exports.RoleController = RoleController = __decorate([
    (0, inversify_express_utils_1.controller)('/api/role'),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.RoleService)),
    __metadata("design:paramtypes", [designation_service_1.RoleService])
], RoleController);
