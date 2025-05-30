import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";

export const connectToDatabase = async () => {
  try {
    //await registerUser();
    await mongoose.connect(process.env.MONGO_URI as string);
    
    console.log("database connection successful");
  } catch (error) {
    console.log("error in database connection", error);
  }
};
