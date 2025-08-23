import mongoose from "mongoose";
import { Role } from "../designation/designation.model";
import { userModel } from "../users/user.model";

interface IDept{
    organizationId:mongoose.Schema.Types.ObjectId,
    deptName:string,
    deptType:string,
    createdAt:Date
}

const deptSchema=new mongoose.Schema<IDept>({

        organizationId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Organization',
            required:true
        },
        deptType:{
            type:String,
            enum:['Technical', 'Non Technical'],
            required:true
        },
        deptName:{
                type:String,
                required:true
        },
        createdAt:{
            type:Date,
            default:Date.now
        }
},{timestamps:true});

deptSchema.pre('deleteOne', { document: true, query: false }, async function (next) {
  const depId = this._id;
  await Role.deleteMany({ departmentId: depId });

  const users=await userModel.find({departmentIdId:depId});
    
    for (const user of users) {
      await user.deleteOne(); 
    }
  next();
});

export const Dept=mongoose.model('Dept',deptSchema);