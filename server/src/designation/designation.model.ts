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
//   const desig = await this.model.findOne(this.getFilter());
//   if (desig) await userModel.deleteMany({ designationId: desig._id });
const filter = this.getFilter();
const depId = filter._id;
const users = await userModel.find({ departmentIdId: depId });

for (const user of users) {
  await user.deleteOne(); 
}
next();
});

export const Role=mongoose.model('Role',roleSchema);