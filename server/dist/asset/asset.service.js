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
exports.AssetService = void 0;
const inversify_1 = require("inversify");
const type_inversify_1 = require("../inversify/type.inversify");
const asset_repo_1 = require("./asset.repo");
let AssetService = class AssetService {
    constructor(assetRepo) {
        this.assetRepo = assetRepo;
    }
    //TODO: Get All Category
    async getAllCategory() {
        const result = await this.assetRepo.getAllCategory();
        return result;
    }
    //TODO: Add category
    async addCategory(req) {
        const result = await this.assetRepo.addCategory(req);
        return result;
    }
    //TODO: Delete Category
    async deleteCategory(id) {
        const result = await this.assetRepo.deleteCategory(id);
        return result;
    }
    //TODO: Get All SubCategory
    async getAllSubCategory(req) {
        const result = await this.assetRepo.getAllSubCategory(req);
        return result;
    }
    //TODO: Get Only Available SubCategory
    async getAvailableSubCategory(id) {
        const result = await this.assetRepo.getAvailableSubCategory(id);
        return result;
    }
    //TODO: Add SubCategory
    async addSubCategory(req) {
        const result = await this.assetRepo.addSubCategory(req);
        return result;
    }
    //TODO: Delete SubCategory
    async deleteSubCategory(id) {
        const result = await this.assetRepo.deleteSubCategory(id);
        return result;
    }
    // //TODO: Request for Asset
    async assetRequest(req) {
        const result = await this.assetRepo.assetRequest(req);
        return result;
    }
    //TODO: Get Pending Asset Requests
    async getPendingAssetRequests(req) {
        const result = await this.assetRepo.getPendingAssetRequests(req);
        return result;
    }
    //TODO: Asset Request Respone
    async assetStatusUpdate(id, req) {
        var _a;
        const result = await this.assetRepo.assetStatusUpdate(id, req);
        if (result.status === 200) {
            if (((_a = result.data) === null || _a === void 0 ? void 0 : _a.status) === "Reject") {
                return result;
            }
            const updateSubCategory = await this.assetRepo.updateSubCategory(result.trackingId);
            return result;
        }
        return result;
    }
    //TODO: Asset Allocation
    async assetAllocation(req) {
        const result = await this.assetRepo.assetAllocation(req);
        return result;
    }
};
exports.AssetService = AssetService;
exports.AssetService = AssetService = __decorate([
    (0, inversify_1.injectable)(),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.AssetRepo)),
    __metadata("design:paramtypes", [asset_repo_1.AssetRepo])
], AssetService);
