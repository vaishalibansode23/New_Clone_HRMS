import mongoose, { Schema } from "mongoose";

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
  managerId: mongoose.Schema.Types.ObjectId;
  teamId: mongoose.Schema.Types.ObjectId;
  email: string;
  password: string;
  organizationId: mongoose.Schema.Types.ObjectId;
  departmentId: mongoose.Schema.Types.ObjectId;
  designationId: mongoose.Schema.Types.ObjectId;
  shiftId: mongoose.Schema.Types.ObjectId;
  documentId: mongoose.Schema.Types.ObjectId;
  addressId: mongoose.Schema.Types.ObjectId;
  otp: string | null;
  otpExpires: Date | null;
  reportingManager: mongoose.Schema.Types.ObjectId;
}

export const userSchema = new Schema<user>({
  empId: { type: String, unique: true },
  firstName: { type: String },
  middleName: { type: String },
  lastName: { type: String },
  gender: { type: String, enum: ["male", "female"] },
  dob: { type: Date },
  doj: { type: Date },
  status: { type: String, enum: ["active", "inactive"] },
  mobileNumber: { type: String },
  role: {
    type: String,
    enum: ["Employee", "Reporting-Manager", "Admin", "TL", "HR", "Jr-HR"],
  },
  reportingManager: {type: mongoose.Schema.Types.ObjectId, ref: "User"},
  //managerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  teamId: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  organizationId: { type: mongoose.Schema.Types.ObjectId, ref: "Organization" },
  departmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Dept" },
  designationId: { type: mongoose.Schema.Types.ObjectId, ref: "Role" },
  shiftId: { type: mongoose.Schema.Types.ObjectId, ref: "Shift" },
  documentId: { type: mongoose.Schema.Types.ObjectId, ref: "Documentation" },
  addressId: { type: mongoose.Schema.Types.ObjectId, ref: "Address" },
  otp: {
    type: String,
    default: null,
  },
  otpExpires: {
    type: Date,
    default: null,
  },
});

export const userModel = mongoose.model<user>("User", userSchema);
