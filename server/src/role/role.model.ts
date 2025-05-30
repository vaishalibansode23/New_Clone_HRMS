import mongoose from "mongoose";

interface IRole{
    deptId:mongoose.Schema.Types.ObjectId,
    roleName:string
};
 
const roleSchema=new mongoose.Schema<IRole>({
    deptId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Dept',
        required:true
    },
    roleName:{
        type:String,
        required:true
    }
});

export const Role=mongoose.model('Role',roleSchema);