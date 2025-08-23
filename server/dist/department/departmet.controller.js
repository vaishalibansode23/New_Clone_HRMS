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
exports.DeptController = void 0;
const inversify_1 = require("inversify");
const inversify_express_utils_1 = require("inversify-express-utils");
const type_inversify_1 = require("../inversify/type.inversify");
const department_service_1 = require("./department.service");
const validateDto_middleware_1 = require("../middleware/validateDto.middleware");
const department_dto_1 = require("./department.dto");
let DeptController = class DeptController {
    constructor(deptService) {
        this.deptService = deptService;
    }
    //todo : Create DepartMent
    async createDepartment(req, res) {
        try {
            const { organizationId, deptType, deptName } = req.body;
            const dept = await this.deptService.createDepartment(organizationId, deptType, deptName);
            res.status(201).json({ message: 'Success', data: dept });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error", error });
        }
    }
    //todo:Get All Departments
    async gelAllDepartments(req, res) {
        try {
            const dept = await this.deptService.gelAllDepartments(req.query);
            res.status(200).json({ message: 'Getting all records', data: dept.data, meta: dept.meta });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Get Department By Id
    async getOneDepartment(req, res) {
        try {
            const { deptId } = req.params;
            const dept = await this.deptService.getOneDepartment(deptId);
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
            const updatedDept = await this.deptService.updateDepartment(deptId, updatedDeptName);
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
            const deletedDept = await this.deptService.deleteDepartment(deptId);
            res.status(deletedDept.code).json({ message: deletedDept.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Get Department By OrganizationId
    async getDeptByOrganization(req, res) {
        try {
            const { orgId } = req.params;
            const depts = await this.deptService.getDeptByOrganization(orgId);
            console.log(depts.message, "in dept controller getbyorganization api");
            res.status(depts.code).json({ data: depts.data, message: depts.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
};
exports.DeptController = DeptController;
__decorate([
    (0, inversify_express_utils_1.httpPost)("/create", (0, validateDto_middleware_1.validateDto)(department_dto_1.DeptDto) /*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], DeptController.prototype, "createDepartment", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getall' /*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], DeptController.prototype, "gelAllDepartments", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getbyid/:deptId' /*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], DeptController.prototype, "getOneDepartment", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)('/update/:deptId' /*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], DeptController.prototype, "updateDepartment", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)('/delete/:deptId' /*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], DeptController.prototype, "deleteDepartment", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getbyorg/:orgId/' /*,authMiddleware,roleWiseAuthrization('Admin','Admin-Hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], DeptController.prototype, "getDeptByOrganization", null);
exports.DeptController = DeptController = __decorate([
    (0, inversify_express_utils_1.controller)('/api/dept'),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.DeptService)),
    __metadata("design:paramtypes", [department_service_1.DeptService])
], DeptController);
