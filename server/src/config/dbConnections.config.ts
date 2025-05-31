import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import { registerUser } from "../utils/userSeeds.utils";

export const connectToDatabase = async () => {
  try {
    
    await mongoose.connect(process.env.MONGO_URI as string);
  //  await registerUser();
    console.log("database connection successful");
  } catch (error) {
    console.log("error in database connection", error);
  }
};
