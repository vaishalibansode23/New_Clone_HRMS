import mongoose from "mongoose";
 const blacklistSchema=new mongoose.Schema({
    token:{
        type:String,
        required:true,
        unique:true
    },
   createdAt: {
    type: Date,
    default: Date.now,
    expires: 25200 
  }
 });

 //blacklistSchema.index({ createdAt: 1 }, { expireAfterSeconds: 300 });

 export const blacklistModel=mongoose.model("blacklistModel",blacklistSchema);