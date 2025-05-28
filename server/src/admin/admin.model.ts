import mongoose, { Schema, Document } from 'mongoose';

export interface Admin {
    name: string;
    email: string;
    password: string;
    role: string;
}


const AdminSchema: Schema = new Schema<Admin>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false },
    role: {type: String, enum: ['admin']}

});

export const AdminModel = mongoose.model<Admin>('Admin', AdminSchema);