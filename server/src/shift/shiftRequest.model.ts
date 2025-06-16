import mongoose from "mongoose";

interface IShiftRequest{
    empId:mongoose.Schema.Types.ObjectId,
    empName:string,
    deptName:mongoose.Schema.Types.ObjectId,
    oldShift:mongoose.Schema.Types.ObjectId,
    newShift:mongoose.Schema.Types.ObjectId,
    status:string,
    description:string

}

const ShiftRequestSchema=new mongoose.Schema<IShiftRequest>({
    empId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'userModel',
        required:true
    },
    empName:{
        type:String,
        required:true
    },
    deptName:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    oldShift:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    newShift:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    status:{
        type:String,
        enum:['Pending','Approved','Rejected'],
        default:'Pending'
    },
    description:{
        type:String,
        required:true
    }
});
 export const shiftRequestModel=mongoose.model('shiftRequestModel',ShiftRequestSchema);