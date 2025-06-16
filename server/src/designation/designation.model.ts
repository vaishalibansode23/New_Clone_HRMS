import mongoose from "mongoose";
import { userModel } from "../users/user.model";

interface IRole{
    departmentId:mongoose.Schema.Types.ObjectId,
    roleName:string
};
 
const roleSchema=new mongoose.Schema<IRole>({
    departmentId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Dept',
        required:true
    },
    roleName:{
        type:String,
        required:true
    }
});

roleSchema.pre('findOneAndDelete', async function (next) {
  const desig = await this.model.findOne(this.getFilter());
  if (desig) await userModel.deleteMany({ designation: desig._id });
  next();
});

export const Role=mongoose.model('Role',roleSchema);