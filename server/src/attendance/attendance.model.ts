import mongoose from "mongoose";
import { ref } from "process";

export interface IAttendance{
    empId: mongoose.Schema.Types.ObjectId;
    date: string;
    checkIn: Date;
    checkOut: Date;
    punctuality: string;
    status: string
}

const attendanceSchema = new mongoose.Schema<IAttendance>({
  empId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  date: { type: String }, // "YYYY-MM-DD"
  checkIn: { type: Date },
  checkOut: { type: Date },
  punctuality: {
    type: String,
    enum: ["On Time", "Late", "Early", "-"],
    default: "-",
  },
  status: {
    type: String,
    enum: ["Full Day", "Half Day", "Leave", "Absent"],
    default: "Absent",
  },
});

export const attendanceModel = mongoose.model<IAttendance>("Attendancse", attendanceSchema);