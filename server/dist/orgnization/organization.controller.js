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
exports.OrganizationController = void 0;
const inversify_1 = require("inversify");
const type_inversify_1 = require("../inversify/type.inversify");
const organization_service_1 = require("./organization.service");
const inversify_express_utils_1 = require("inversify-express-utils");
let OrganizationController = class OrganizationController {
    constructor(organizationService) {
        this.organizationService = organizationService;
    }
    //todo : Create Organization
    async createOrganization(req, res) {
        try {
            console.log("in cpntroller");
            const { organizationName, location } = req.body;
            console.log("Organization Name:", organizationName);
            console.log("Location Name:", location);
            const org = await this.organizationService.createOrganization(organizationName, location);
            res.status(org.status).json({ message: org.message });
        }
        catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //todo:Get All Organizations
    async gelAllOrganization(req, res) {
        try {
            const organizations = await this.organizationService.gelAllOrganization(req.query);
            res.status(200).json({ message: 'Getting all records', data: organizations.data, meta: organizations.meta });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    //todo:Get Organization By Id
    async getOneOrganization(req, res) {
        try {
            const { orgId } = req.params;
            const organization = await this.organizationService.getOneOrganization(orgId);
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
            const updatedOrg = await this.organizationService.updateOrganization(orgId, updatedLocation);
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
            console.log("Inside repository layer", orgId);
            const deletedOrg = await this.organizationService.deleteOrganization(orgId);
            res.status(deletedOrg.code).json({ message: deletedOrg.message });
        }
        catch (error) {
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
};
exports.OrganizationController = OrganizationController;
__decorate([
    (0, inversify_express_utils_1.httpPost)('/create'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], OrganizationController.prototype, "createOrganization", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getall'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], OrganizationController.prototype, "gelAllOrganization", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)('/getbyid/:orgId' /*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], OrganizationController.prototype, "getOneOrganization", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)('/update/:orgId' /*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], OrganizationController.prototype, "updateOrganization", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)('/delete/:orgId' /*,authMiddleware,roleWiseAuthrization('admin','admin-hr')*/),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], OrganizationController.prototype, "deleteOrganization", null);
exports.OrganizationController = OrganizationController = __decorate([
    (0, inversify_express_utils_1.controller)('/api/organization'),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.OrganizationService)),
    __metadata("design:paramtypes", [organization_service_1.OrganizationService])
], OrganizationController);
