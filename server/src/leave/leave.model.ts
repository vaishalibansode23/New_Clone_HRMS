import mongoose, { mongo } from "mongoose";

export interface ILeave{
    userId:mongoose.Schema.Types.ObjectId,
    empId:string,
    empName:string,
    leaveType:string,
    date:Date,
    day:string,
    fromDate:Date,
    toDate:Date,
    fromDayType:string,
    toDayType:string,
    total:number,
    reason:string,
    currentMonthBalanceLeave:number,
   // balanceLeaves:number,
    leaveStatus:string
};
const leaveSchema=new mongoose.Schema<ILeave>({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'userModel',
        required:true,   
    },
    empId:{
        type:String,
        required:true
    },
    empName:{
        type:String,
        required:true
    },
    leaveType:{
        type:String,
        enum:['Sick Leave' , 'Casual Leave','Half Day'],
        required:true
    },
    date:{
        type:Date,
        default:Date.now()
    },
    day:{
        type:String,
        enum:['Sunday','Monday','Tuesday' ,'Wednesday' ,'Thursday' ,'Friday' ,'Saturday'],
        required:true
    },
    fromDate:{
        type:Date,
        required:true
    },
    toDate:{
        type:Date,
        required:true
    },
    fromDayType: {
  type: String,
  enum: ["Full", "Half"],
  default: "Full"
},
toDayType: {
  type: String,
  enum: ["Full", "Half"],
  default: "Full"
},
    total:{
        type:Number
    },
    reason:{
        type:String,
        required:true
    },
    currentMonthBalanceLeave:{
        type:Number,
        default:1.5
    },
    // balanceLeaves:{
    //     type:Number,
    //     default:0
    // },
    leaveStatus:{
        type:String,
        enum:['Pending' , 'Approved' , 'Rejected'],
        default:'Pending'
    }
});

export const leaveModel=mongoose.model<ILeave>('leaveModel',leaveSchema);