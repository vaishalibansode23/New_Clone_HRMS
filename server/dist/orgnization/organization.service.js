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
exports.OrganizationService = void 0;
const inversify_1 = require("inversify");
const organization_repo_1 = require("./organization.repo");
const type_inversify_1 = require("../inversify/type.inversify");
let OrganizationService = class OrganizationService {
    constructor(organizationRepo) {
        this.organizationRepo = organizationRepo;
        this.deleteOrganization = async (orgId) => {
            console.log("Inside service layer");
            return await this.organizationRepo.deleteOrganization(orgId);
        };
        this.updateOrganization = async (orgId, updatedLocation) => {
            return await this.organizationRepo.updateOrganization(orgId, updatedLocation);
        };
        this.getOneOrganization = async (orgId) => {
            return this.organizationRepo.getOneOrganization(orgId);
        };
        this.gelAllOrganization = async (query) => {
            return this.organizationRepo.gelAllOrganization(query);
        };
        this.createOrganization = async (organizationName, location) => {
            return await this.organizationRepo.createOrganization(organizationName, location);
        };
    }
};
exports.OrganizationService = OrganizationService;
exports.OrganizationService = OrganizationService = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.OrganizationRepo)),
    __metadata("design:paramtypes", [organization_repo_1.OrganizationRepo])
], OrganizationService);
