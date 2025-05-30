import { injectable } from "inversify";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'
import { userModel } from "../users/user.model";

@injectable()
export class AuthRepo{

    login = async (email: string, password: string) => {
    try {
      console.log(email,password,"in repo")
      const existingEmail = await userModel.findOne({ email: email });
      console.log(existingEmail,"in repo")
      if (!existingEmail) {
        return { status: 404, message: "User Not Found" };
      }
      const isMatched = await bcrypt.compare(password, existingEmail.password);
      if (!isMatched) {
        return { status: 401, message: "Incorrect password" };
      }
      const token = jwt.sign(
        { _id: existingEmail._id, role: existingEmail.role },
        process.env.JWT_SECRET as string,
        { expiresIn: "7h" }
      );
      return { status: 200, message: "Login Successful", token: token,role:existingEmail.role };
    } catch (error) {
      return { status: 500, message: "Internal Server error" };
    }
  };

}