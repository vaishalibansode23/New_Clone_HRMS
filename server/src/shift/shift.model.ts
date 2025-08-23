import mongoose from "mongoose"
import { userModel } from "../users/user.model";

export interface IShift{
    shiftName:string,
    fromTime:string,
    toTime:string
}

const shiftSchema=new mongoose.Schema<IShift>({

    shiftName:{
        type:String,
        enum:['General','Morning','Evening','Night'],
        default:'General',
        required:true,
        unique:true,

    },
    fromTime:{
        type:String,
        default:'09:00 AM',
        required:true,
    },
    toTime:{
       type:String,
        default:'06:00 AM',
        required:true,
    }
});

// Create a compound index
shiftSchema.index({ fromTime: 1, toTime: 1 }, { unique: true });

shiftSchema.pre('findOneAndDelete', async function (next) {
  const shift = await this.model.findOne(this.getFilter());
  if (shift && shift.employee) {
    await userModel.deleteMany({ _id: shift.employee });
  }
  next();
});

export const Shift=mongoose.model('Shift',shiftSchema);