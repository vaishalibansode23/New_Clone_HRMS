import mongoose, { Schema } from 'mongoose';

export interface user {
    empId: string;
    firstName: string;
    middleName: string;
    lastName: string;
    gender: string;
    dob: Date;
    doj: Date;
    status: string;
    mobileNumber: string;
    role: string;
    email: string;
    password: string;
    documentId: mongoose.Schema.Types.ObjectId;
    organizationId: mongoose.Schema.Types.ObjectId;
    addressId: mongoose.Schema.Types.ObjectId;
}

export const userSchema = new Schema<user>({
    empId: {type: String, unique: true, required: false},
    firstName: { type: String },
    middleName: {type: String},
    lastName: {type: String},
    gender: {type: String, enum:['male', 'female']},
    dob: { type: Date },
    doj: {type: Date},
    status: {type: String, enum:['active', 'inactive']},
    mobileNumber: {type: String},
    role: {type: String, enum:['admin', 'admin-hr', 'jr-hr', 'employee']},
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    documentId: {type: mongoose.Schema.Types.ObjectId, ref: "Documentation", required: false},
    organizationId: {type: mongoose.Schema.Types.ObjectId, ref: "Organization", required: false},
    addressId: {type: mongoose.Schema.Types.ObjectId, ref: "Address", required: false},
});

export const userModel = mongoose.model<user>('User', userSchema);
