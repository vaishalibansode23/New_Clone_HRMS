import mongoose, { model, Schema } from "mongoose";

export interface IAssetAssign {
    empId: mongoose.Schema.Types.ObjectId,
    assetCategoryId: mongoose.Schema.Types.ObjectId,
    desc: string,
    status: string
}

const assetAssignSchema = new Schema<IAssetAssign>({
    empId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        require: true
    },
    assetCategoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'AssetCategory',
        require: true
    },
    desc: {
        type: String,
    },
    status: {
        type: String,
        enum: ['Approved', 'Reject', 'Pending'],
        default: 'Pending'
    }
})

export const AssetAssign = model<IAssetAssign>("AssetAssign", assetAssignSchema)