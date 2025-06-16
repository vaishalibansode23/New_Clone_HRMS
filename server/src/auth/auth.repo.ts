import { injectable } from "inversify";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'
import { userModel } from "../users/user.model";

@injectable()
export class AuthRepo{

    login = async (email: string, password: string) => {
    try {
  
      const existingEmail = await userModel.findOne({ email: email });
      if (!existingEmail) {
        return { status: 404, message: "User Not Found" };
      }
      const isMatched = await bcrypt.compare(password, existingEmail.password);
      if (!isMatched) {
        return { status: 401, message: "Incorrect password" };
      }
      const accessToken = jwt.sign(
        { _id: existingEmail._id, role: existingEmail.role },
        process.env.JWT_SECRET as string,
        { expiresIn: "9h" }
      );
      const refreshToken = jwt.sign(
          { _id: existingEmail._id },
          process.env.REFRESH_TOKEN_SECRET as string,
          { expiresIn: "14h" }
        );
      return { status: 200, message: "Login Successful", accessToken: accessToken,refreshToken:refreshToken,role:existingEmail.role ,user:existingEmail};
    } catch (error) {
      return { status: 500, message: "Internal Server error" };
    }
  };

}