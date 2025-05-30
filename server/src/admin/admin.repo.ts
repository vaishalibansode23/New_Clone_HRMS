import { user, userModel } from './../users/user.model';
import { injectable } from "inversify";
import { AdminModel } from "./admin.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


@injectable()
export class AdminRepo {
  //TODO : Admin signup
  async signUp(name: string, email: string, password: string) {
    try {
      const existingAdmin = await AdminModel.findOne({ email });
      if (existingAdmin) {
        return { status: 409, message: `User Already Exist with id ${email}` };
      }
      const hashedPassword = await bcrypt.hash(password, 10);

      const newAdmin = new AdminModel({
        name,
        email,
        password: hashedPassword,
      });

      const saveAdmin = await newAdmin.save();

      return { status: 201, message: "Successfully Submit", data: saveAdmin };
    } catch (error) {
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Admin login
  async login(email: string, password: string) {
    try {
      const existingEmail = await AdminModel.findOne({ email: email });
      
      console.log(existingEmail+ "hey");
      
      if (!existingEmail) {
        return { status: 404, message: "User Not Found" };
      }
      const isMatched = await bcrypt.compare(password, existingEmail.password);
      console.log(isMatched);
      
      if (!isMatched) {
        return { status: 401, message: "Incorrect password" };
      }
      console.log("in repo");

      const token = jwt.sign(
        { _id: existingEmail._id},
        process.env.JWT_SECRET as string,
        { expiresIn: "7d" }
      );
      console.log(token);
      
      return { status: 200, message: "Login Successful", token: token };
    } catch (error) {
      console.log(error);
      
      return { status: 500, message: "Internal Server error" };
    }
  };

  //TODO: Create HR
  async createHr(email: string, password: string){
    try {
      const existingHr = await userModel.findOne({ email });
      if (existingHr) {
        return { status: 409, message: `User Already Exist with id ${email}` };
      }
      const hashedPassword = await bcrypt.hash(password, 10);
   //   console.log(hashedPassword);
      
      const newHr = new userModel({
        email,
        password: hashedPassword,
      });
      console.log(newHr);
      
      const saveHr = await newHr.save(); 
   //   console.log(saveHr);
      
      return { status: 201, message: "HR created", data: saveHr };
    } catch (error) {
      console.log(error);
      return { status: 500, message: "Internal Server error" };
    }
  }

}
