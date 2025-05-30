import mongoose from "mongoose"

interface IShift{
    shiftName:string,
    time:string
}

const shiftSchema=new mongoose.Schema<IShift>({

    shiftName:{
        type:String,
        default:'General',
        required:true,

    },
    time:{
        type:String,
        default:'9 to 6',
        required:true
    }
});

export const Shift=mongoose.model('Shift',shiftSchema);