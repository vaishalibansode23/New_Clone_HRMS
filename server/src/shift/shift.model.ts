import mongoose from "mongoose"

interface IShift{
    shiftName:string,
    time:string
}

const shiftSchema=new mongoose.Schema<IShift>({

    shiftName:{
        type:String,
        enum:['General','Morning','Evening','Night'],
        default:'General',
        required:true,
        unique:true,

    },
    time:{
        type:String,
        enum:['9 to 6','10 to 7','11 to 8','12 to 9'],
        default:'9 to 6',
        required:true,
        unique:true,
    }
});

export const Shift=mongoose.model('Shift',shiftSchema);