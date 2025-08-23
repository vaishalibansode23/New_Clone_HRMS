"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationRepo = void 0;
const inversify_1 = require("inversify");
const orgnization_model_1 = require("./orgnization.model");
const pagination_utils_1 = require("../utils/pagination.utils");
let OrganizationRepo = class OrganizationRepo {
    constructor() {
        this.deleteOrganization = async (orgId) => {
            try {
                console.log("Inside repository layer");
                const deletedOrg = await orgnization_model_1.Organization.findById({ _id: orgId });
                if (deletedOrg) {
                    await deletedOrg.deleteOne();
                    return { code: 204, message: 'deleted Successfully' };
                }
                return { code: 404, message: 'Organization not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.updateOrganization = async (orgId, updatedLocation) => {
            try {
                const updatedData = await orgnization_model_1.Organization.findByIdAndUpdate({ _id: orgId }, { location: updatedLocation });
                if (updatedData) {
                    return { code: 204, message: 'updated Successfully' };
                }
                return { code: 404, message: 'Organization not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.getOneOrganization = async (orgId) => {
            try {
                const organization = await orgnization_model_1.Organization.findById({ _id: orgId });
                if (organization) {
                    return { code: 200, data: orgnization_model_1.Organization };
                }
                return { code: 404, message: 'Organization not exist' };
            }
            catch (error) {
                return { code: 500, message: "Internal Server Error" };
            }
        };
        this.gelAllOrganization = async (query) => {
            try {
                const paginatedData = await (0, pagination_utils_1.queryBuilder)(orgnization_model_1.Organization, query, {
                    searchFields: ["location", "organizationName"],
                    filters: {},
                    sort: query.sort,
                    allowedSortFields: ["location", "organizationName"],
                    defaultSort: "organizationName",
                    page: Number(query.page),
                    limit: Number(query.limit),
                });
                return { data: paginatedData.data, meta: paginatedData.meta };
            }
            catch (error) {
                return { status: 500, message: "Internal Server Error" };
            }
        };
        this.createOrganization = async (organizationName, location) => {
            try {
                const newOrganization = new orgnization_model_1.Organization({ organizationName, location });
                await newOrganization.save();
                return { status: 201, message: 'Success' };
            }
            catch (error) {
                return { status: 500, message: 'Internal Server Error', error };
            }
        };
    }
};
exports.OrganizationRepo = OrganizationRepo;
exports.OrganizationRepo = OrganizationRepo = __decorate([
    (0, inversify_1.injectable)()
], OrganizationRepo);
