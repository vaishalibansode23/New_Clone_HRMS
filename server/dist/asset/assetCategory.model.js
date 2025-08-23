"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetCategory = void 0;
const mongoose_1 = require("mongoose");
const assetSubCategory_model_1 = require("./assetSubCategory.model");
const assetCategorySchema = new mongoose_1.Schema({
    name: {
        type: String,
        unique: true,
        require: true,
    },
    description: {
        type: String
    }
});
exports.AssetCategory = (0, mongoose_1.model)("AssetCategory", assetCategorySchema);
assetCategorySchema.pre('deleteOne', { document: true, query: false }, async function (next) {
    const assetCategoryId = this._id;
    await assetSubCategory_model_1.AssetSubCategory.deleteMany({ assetCategoryId: assetCategoryId });
    next();
});
