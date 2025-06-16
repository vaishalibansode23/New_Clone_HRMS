import mongoose, { model, Schema } from "mongoose";

export interface IAssetSubCategory {
    assetCategoryId: mongoose.Schema.Types.ObjectId,
    name: string,
    desc: string,
    trackingId: number,
    purchaseDate: Date,
    expiryDate: Date,
    status: string
}

const assetSubCategorySchema = new Schema<IAssetSubCategory>({
    assetCategoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "AssetCategory"
    },
    name:{
        type: String,
        required: true
    },
    desc: {
        type: String
    },
    trackingId: {
        type: Number,
        unique: true,
        required: true,
    },
    purchaseDate: {
        type: Date,
        required: true
    },
    expiryDate: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ['In Use', 'Available', 'Not Available'],
        default: 'Available'
    }
})

export const AssetSubCategory = model<IAssetSubCategory>("AssetSubCategory", assetSubCategorySchema);