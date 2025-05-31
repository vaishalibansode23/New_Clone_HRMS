
import bcrypt from "bcryptjs";
import { userModel } from "../users/user.model";

export const registerUser = async () => {
  try {
    const hashedPassword = await bcrypt.hash("admin123", 10);
    const admin = new userModel({
      firstName: "Admin",
      email: "admin123@gmail.com",
      password: hashedPassword,
      role: "admin",
    });
  //  console.log(admin);

   const adminSave= await admin.save();
    console.log(adminSave);
  } catch (error) {
    console.log(error);
  }
};
// registerUser();
