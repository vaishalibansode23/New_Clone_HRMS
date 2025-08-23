
import mongoose  from "mongoose"
import { Dept } from "../department/department.model";
import { userModel } from "../users/user.model";

interface IOrganization {
    organizationName:string,
    location:string,
    createdAt:Date
};

const organizationSchame=new mongoose.Schema<IOrganization>({
    organizationName:{
        type:String,
        required:true
    },
    location:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now, 
    }
},
{
  timestamps: true
});

// organizationSchame.pre('deleteOne', { document: true, query: false }, async function (next) {
//   const orgId = this._id;
//   await Dept.deleteMany({ organization: orgId });
//   next();
// });

organizationSchame.pre('deleteOne', { document: true, query: false }, async function (next) {
  const orgId = this._id;
   const departments = await Dept.find({ organizationId: orgId });

  for (const dept of departments) {
    await dept.deleteOne(); 
  }

  const users=await userModel.find({organizationId:orgId});
  
  for (const user of users) {
    await user.deleteOne(); 
  }
  next();
});

export const Organization=mongoose.model<IOrganization>('Organization',organizationSchame);