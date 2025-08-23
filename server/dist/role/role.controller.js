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
const role_service_1 = require("./role.service");
const validateDto_middleware_1 = require("../middleware/validateDto.middleware");
const role_dto_1 = require("./role.dto");
const auth_middleware_1 = require("../middleware/auth.middleware");
const roleWiseAuthrization_middleware_1 = require("../middleware/roleWiseAuthrization.middleware");
let RoleController = class RoleController {
    constructor(roleService) {
        this.roleService = roleService;
    }
    //todo : Create Role
    async createRole(req, res) {
        try {
            const { deptId, roleName } = req.body;
            const role = await this.roleService.createRole(deptId, roleName);
            res.status(201).json({ message: 'Success', data: role });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo:Get All Role
    async gelAllRole(req, res) {
        try {
            const roles = await this.roleService.gelAllRole();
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
            const { updatedRoleName } = req.body;
            const updatedRole = await this.roleService.updateRole(roleId, updatedRoleName);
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
            const deletedRole = await this.roleService.deleteRole(roleId);
            res.status(deletedRole.code).json({ message: deletedRole.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
};
exports.RoleController = RoleController;
__decorate([
    (0, inversify_express_utils_1.httpPost)("/create", (0, validateDto_middleware_1.validateDto)(role_dto_1.RoleDto), auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('admin', 'admin-hr')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "createRole", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getall', auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('admin', 'admin-hr')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "gelAllRole", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getbyid/:id', auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('admin', 'admin-hr')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "getOneRole", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)('/update/:id', auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('admin', 'admin-hr')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "updateRole", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)('/delete/:id', auth_middleware_1.authMiddleware, (0, roleWiseAuthrization_middleware_1.roleWiseAuthrization)('admin', 'admin-hr')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "deleteRole", null);
exports.RoleController = RoleController = __decorate([
    (0, inversify_express_utils_1.controller)('/api/role'),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.RoleService)),
    __metadata("design:paramtypes", [role_service_1.RoleService])
], RoleController);
