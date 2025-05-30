import mongoose from "mongoose"

interface IShift{
    shiftName:string,
    time:string
}

const shiftSchema=new mongoose.Schema<IShift>({

    shiftName:{
        type:String,
        enum:['General','Second'],
        required:true,

    },
    time:{
        type:String,
        enum:['9 to 6','11 to 8'],
        required:true
    }
});

export const Shift=mongoose.model('Shift',shiftSchema);