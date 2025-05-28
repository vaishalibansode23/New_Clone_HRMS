
import mongoose  from "mongoose"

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
        default:Date.now
    }

});

export const Organization=mongoose.model<IOrganization>('Organization',organizationSchame);