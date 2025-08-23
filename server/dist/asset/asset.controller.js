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
exports.AssetController = void 0;
const inversify_1 = require("inversify");
const inversify_express_utils_1 = require("inversify-express-utils");
const type_inversify_1 = require("../inversify/type.inversify");
const asset_service_1 = require("./asset.service");
let AssetController = class AssetController {
    constructor(assetService) {
        this.assetService = assetService;
    }
    //TODO: Get All Category
    async getAllCategory(req, res) {
        try {
            const result = await this.assetService.getAllCategory();
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Add category
    async addCategory(req, res) {
        try {
            const result = await this.assetService.addCategory(req);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Delete Category
    async deleteCategory(req, res) {
        try {
            const id = req.params.id;
            const result = await this.assetService.deleteCategory(id);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Get All SubCategory
    async getAllSubCategory(req, res) {
        try {
            const result = await this.assetService.getAllSubCategory(req);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Get Only Available SubCategory
    async getAvailableSubCategory(req, res) {
        try {
            const id = req.params.id;
            const result = await this.assetService.getAvailableSubCategory(id);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Add SubCategory
    async addSubCategory(req, res) {
        try {
            const result = await this.assetService.addSubCategory(req);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Delete SubCategory
    async deleteSubCategory(req, res) {
        try {
            const id = req.params.id;
            const result = await this.assetService.deleteSubCategory(id);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Request for Asset
    async assetRequest(req, res) {
        try {
            const result = await this.assetService.assetRequest(req);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Get all asset or Pending
    //* When get asset by status then we pass status in endpoint query
    async getPendingAssetRequests(req, res) {
        try {
            const result = await this.assetService.getPendingAssetRequests(req);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Asset Request Respone
    async assetStatusUpdate(req, res) {
        try {
            const id = req.params.id;
            const result = await this.assetService.assetStatusUpdate(id, req);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
    //TODO: Asset Allocation
    async assetAllocation(req, res) {
        try {
            const result = await this.assetService.assetAllocation(req);
            res
                .status(result.status)
                .json({ message: result.message, data: result.data });
        }
        catch (error) {
            console.log("Error in controller :" + error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
};
exports.AssetController = AssetController;
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getcategory"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "getAllCategory", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/addcategory"),
    __param(0, (0, inversify_express_utils_1.request)()),
    __param(1, (0, inversify_express_utils_1.response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "addCategory", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)("/deletecategory/:id"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "deleteCategory", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getsubcategory"),
    __param(0, (0, inversify_express_utils_1.request)()),
    __param(1, (0, inversify_express_utils_1.response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "getAllSubCategory", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getavailable/:id"),
    __param(0, (0, inversify_express_utils_1.request)()),
    __param(1, (0, inversify_express_utils_1.response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "getAvailableSubCategory", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/addsubcategory"),
    __param(0, (0, inversify_express_utils_1.request)()),
    __param(1, (0, inversify_express_utils_1.response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "addSubCategory", null);
__decorate([
    (0, inversify_express_utils_1.httpDelete)("/deletesubcategory/:id"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "deleteSubCategory", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/assetrequest"),
    __param(0, (0, inversify_express_utils_1.request)()),
    __param(1, (0, inversify_express_utils_1.response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "assetRequest", null);
__decorate([
    (0, inversify_express_utils_1.httpGet)("/getasset"),
    __param(0, (0, inversify_express_utils_1.request)()),
    __param(1, (0, inversify_express_utils_1.response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "getPendingAssetRequests", null);
__decorate([
    (0, inversify_express_utils_1.httpPatch)("/updatestatus/:id"),
    __param(0, (0, inversify_express_utils_1.request)()),
    __param(1, (0, inversify_express_utils_1.response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "assetStatusUpdate", null);
__decorate([
    (0, inversify_express_utils_1.httpPost)("/allocation"),
    __param(0, (0, inversify_express_utils_1.request)()),
    __param(1, (0, inversify_express_utils_1.response)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AssetController.prototype, "assetAllocation", null);
exports.AssetController = AssetController = __decorate([
    (0, inversify_express_utils_1.controller)("/api/asset"),
    __param(0, (0, inversify_1.inject)(type_inversify_1.TYPES.AssetService)),
    __metadata("design:paramtypes", [asset_service_1.AssetService])
], AssetController);
