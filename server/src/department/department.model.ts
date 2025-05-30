import mongoose from "mongoose";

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
});

export const Dept=mongoose.model('Dept',deptSchema);