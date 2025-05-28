import mongoose, { Schema } from 'mongoose';

export interface employee {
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

}

export const employeeSchema = new Schema<employee>({
    firstName: { type: String },
    middleName: {type: String},
    lastName: {type: String},
    gender: {type: String, enum:['male', 'female']},
    dob: { type: Date },
    doj: {type: Date},
    status: {type: String, enum:['active', 'inactive']},
    mobileNumber: {type: String},
    role: {type: String, enum:['admin-hr', 'jr-hr', 'user']},
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
});

export const employeeModel = mongoose.model<employee>('employee', employeeSchema);
