import mongoose, { model, Schema } from "mongoose";
import { AssetSubCategory } from "./assetSubCategory.model";

export interface IAssetCategory{
    name: string,
    description: string
}

const assetCategorySchema = new Schema<IAssetCategory>({
    name: {
        type: String,
        unique: true,
        require: true,
    },
    description: {
        type: String
    }
})

export const AssetCategory = model<IAssetCategory>("AssetCategory", assetCategorySchema)

assetCategorySchema.pre('deleteOne', { document: true, query: false}, async function (next) {
    const assetCategoryId = this._id;
    await AssetSubCategory.deleteMany({assetCategoryId: assetCategoryId})
    next();
})