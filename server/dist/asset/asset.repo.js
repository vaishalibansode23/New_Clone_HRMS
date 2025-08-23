"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetRepo = void 0;
const inversify_1 = require("inversify");
const assetCategory_model_1 = require("./assetCategory.model");
const assetSubCategory_model_1 = require("./assetSubCategory.model");
const assetAssign_model_1 = require("./assetAssign.model");
let AssetRepo = class AssetRepo {
    //TODO: Get All Category
    async getAllCategory() {
        try {
            const getCategories = await assetCategory_model_1.AssetCategory.find();
            if (!getCategories || getCategories.length === 0) {
                return { status: 404, message: "No records" };
            }
            return {
                status: 200,
                message: "Record fetch successfully",
                data: getCategories,
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Add category
    async addCategory(req) {
        try {
            const { name } = req.body;
            const categoryExit = await assetCategory_model_1.AssetCategory.findOne({ name: name });
            if (categoryExit) {
                return { status: 409, message: "Category already exit" };
            }
            const saveCategory = new assetCategory_model_1.AssetCategory({
                name: name,
            });
            const newCategory = await saveCategory.save();
            return {
                status: 201,
                message: "Category created successfully",
                data: newCategory,
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Delete Category
    async deleteCategory(id) {
        try {
            const deleteCategory = await assetCategory_model_1.AssetCategory.findById({ _id: id });
            if (deleteCategory) {
                await assetCategory_model_1.AssetCategory.deleteOne();
                return {
                    status: 200,
                    message: "Category delete successfully",
                    data: deleteCategory,
                };
            }
            return {
                status: 404,
                message: "Category not exit",
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Get All SubCategory
    async getAllSubCategory(req) {
        try {
            const { name } = req.body;
            //onsole.log(name);
            const getCategories = await assetCategory_model_1.AssetCategory.findOne({ name: name });
            if (!getCategories) {
                return { status: 404, message: "No category found" };
            }
            const assetCategoryId = getCategories._id;
            //console.log(assetCategoryId);
            const getSubCategories = await assetSubCategory_model_1.AssetSubCategory.find({
                assetCategoryId: assetCategoryId,
            });
            //console.log(getSubCategories);
            if (!getSubCategories || getSubCategories.length === 0) {
                return { status: 404, message: "No records" };
            }
            return {
                status: 200,
                message: "Record fetch successfully",
                data: getSubCategories,
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Get Only Available SubCategory
    async getAvailableSubCategory(id) {
        try {
            const getSubcategory = await assetSubCategory_model_1.AssetSubCategory.find({
                assetCategoryId: id,
            });
            // console.log(getSubcategory);
            const availableSubCategory = getSubcategory.filter((assetSubCategory) => assetSubCategory.status === "Available");
            console.log(availableSubCategory);
            if (availableSubCategory.length === 0) {
                return { status: 404, message: "No records" };
            }
            return {
                status: 200,
                message: "Available SubCategory",
                data: availableSubCategory,
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Add SubCategory
    async addSubCategory(req) {
        try {
            const { id, name, desc, trackingId, purchaseDate, expiryDate, status } = req.body;
            // Check for duplicate trackingId
            const existingSubCategory = await assetSubCategory_model_1.AssetSubCategory.findOne({
                trackingId: trackingId,
            });
            if (existingSubCategory) {
                return {
                    status: 409,
                    message: "Sub-Category with this trackingId already exists",
                };
            }
            const saveSubCategory = new assetSubCategory_model_1.AssetSubCategory({
                assetCategoryId: id,
                name: name,
                desc: desc,
                trackingId: trackingId,
                purchaseDate: purchaseDate,
                expiryDate: expiryDate,
                status: status,
            });
            const newSubCategory = await saveSubCategory.save();
            return {
                status: 201,
                message: "Sub-Category created successfully",
                data: newSubCategory,
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Delete SubCategory
    async deleteSubCategory(id) {
        try {
            const deleteHoliday = await assetSubCategory_model_1.AssetSubCategory.findByIdAndDelete(id);
            return {
                status: 200,
                message: "SubCategory delete successfully",
                data: deleteHoliday,
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Request for Asset
    async assetRequest(req) {
        try {
            const { empId, categoryId, desc, status } = req.body;
            const saveAssetAssign = new assetAssign_model_1.AssetAssign({
                empId: empId,
                assetCategoryId: categoryId,
                desc: desc,
                status: status,
            });
            const newAssetAssign = await saveAssetAssign.save();
            return {
                status: 201,
                message: "Request created successfully",
                data: newAssetAssign,
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Get Pending Asset Requests
    async getPendingAssetRequests(req) {
        try {
            const { status } = req.query;
            if (status === "Pending") {
                const pendingRequests = await assetAssign_model_1.AssetAssign.find({ status: "Pending" });
                if (!pendingRequests || pendingRequests.length === 0) {
                    return { status: 404, message: "No pending requests found" };
                }
                return {
                    status: 200,
                    message: "Pending requests fetched successfully",
                    data: pendingRequests,
                };
            }
            const getAssets = await assetAssign_model_1.AssetAssign.find();
            return {
                status: 200,
                message: "Pending requests fetched successfully",
                data: getAssets,
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Asset Request Respone
    async assetStatusUpdate(id, req) {
        try {
            const { status, trackingId } = req.body;
            console.log(trackingId);
            const assetRequsetExit = await assetAssign_model_1.AssetAssign.findOne({ _id: id });
            if (!assetRequsetExit || assetRequsetExit.status !== "Pending") {
                return { status: 404, message: "Something went wrong" };
            }
            const asseteRequestUpdate = await assetAssign_model_1.AssetAssign.findByIdAndUpdate(id, { $set: req.body }, { new: true });
            return {
                status: 200,
                message: "Holiday update successfully",
                data: asseteRequestUpdate,
                trackingId: trackingId,
            };
        }
        catch (error) {
            console.log("Error in repo :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Change subcategory status
    async updateSubCategory(trackingId) {
        try {
            const subCategoryExit = await assetSubCategory_model_1.AssetSubCategory.findOne({ trackingId });
            console.log(subCategoryExit);
            const subCategoryUpdate = await assetSubCategory_model_1.AssetSubCategory.findByIdAndUpdate(subCategoryExit === null || subCategoryExit === void 0 ? void 0 : subCategoryExit._id, { status: "In Use" }, { new: true });
            return {
                status: 200,
                message: "SubCategory status change successfully",
                data: subCategoryUpdate,
            };
        }
        catch (error) {
            console.log("Error in repo while change subcategory  :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
    //TODO: Asset Allocation
    async assetAllocation(req) {
        try {
            const { empId, assetSubCategoryId, desc } = req.body;
            const getCategory = await assetSubCategory_model_1.AssetSubCategory.findById(assetSubCategoryId);
            if (!getCategory) {
                return { status: 404, message: "Asset not found" };
            }
            const saveAssetAssign = new assetAssign_model_1.AssetAssign({
                empId: empId,
                assetCategoryId: getCategory.assetCategoryId,
                desc: desc,
                status: "Approved",
            });
            if (!saveAssetAssign) {
                return { status: 500, message: "Something went wrong" };
            }
            const subCategoryUpdate = await assetSubCategory_model_1.AssetSubCategory.findByIdAndUpdate(assetSubCategoryId, { status: "In Use" }, { new: true });
            return {
                status: 201,
                message: "Assset assign successfully and SubCategory status change successfully",
                data: saveAssetAssign,
            };
        }
        catch (error) {
            console.log("Error in repo while change subcategory  :" + error);
            return { status: 500, message: "Internal Server Error" };
        }
    }
};
exports.AssetRepo = AssetRepo;
exports.AssetRepo = AssetRepo = __decorate([
    (0, inversify_1.injectable)()
], AssetRepo);
