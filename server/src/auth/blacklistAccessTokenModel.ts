import mongoose from "mongoose";
 const blacklistSchema=new mongoose.Schema({
    accessToken:{
        type:String,
        required:true,
        unique:true
    },
   createdAt: {
    type: Date,
    default: Date.now,
    expires: 32400 // 9 hours in seconds
  }
 });

 export const blacklistModel=mongoose.model("blacklistModel",blacklistSchema);