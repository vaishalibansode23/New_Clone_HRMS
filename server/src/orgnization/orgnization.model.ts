
import mongoose  from "mongoose"
import { Dept } from "../department/department.model";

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

organizationSchame.pre('deleteOne', { document: true, query: false }, async function (next) {
  const orgId = this._id;
  await Dept.deleteMany({ organization: orgId });
  next();
});

export const Organization=mongoose.model<IOrganization>('Organization',organizationSchame);