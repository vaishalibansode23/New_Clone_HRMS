import mongoose from "mongoose"
import { userModel } from "../users/user.model";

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
        enum:['09 to 06','10 to 07','11 to 08','12 to 09'],
        default:'09 to 06',
        required:true,
        unique:true,
    }
});

shiftSchema.pre('findOneAndDelete', async function (next) {
  const shift = await this.model.findOne(this.getFilter());
  if (shift && shift.employee) {
    await userModel.deleteMany({ _id: shift.employee });
  }
  next();
});

export const Shift=mongoose.model('Shift',shiftSchema);