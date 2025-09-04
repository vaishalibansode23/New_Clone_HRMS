import { injectable } from "inversify";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { userModel } from "../users/user.model";
import { generateOTP } from "../utils/otp.util";

@injectable()
export class AuthRepo {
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

  //TODO : Send OTP
  async sendOtp(emailAddress: string) {
    try {
      const userExit = await userModel.findOne({ email: emailAddress });
     // console.log(userExit);

      if (!userExit) {
        return { status: 404, message: "user not exist" };
      }

      const otp = generateOTP();
      //console.log(otp);

      userExit.otp = otp;
      userExit.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
      console.log("hellooooooooooo1");
      await userExit.save();
      console.log("hellooooooooooo");
      

      return {
        status: 200,
        message: "you can change password",
        otp: otp,
        email: userExit.email,
      };
    } catch (error) {
      return { status: 500, message: "Internal Server error" };
    }
  }

  //TODO: Verify OTP
  async verifyOtp(emailAddress: string, otp: string) {
    try {
      const user = await userModel.findOne({ email: emailAddress });
      console.log("user",user);
      

      if (!user || user.otp !== otp || new Date() > user.otpExpires!) {
        throw new Error("Invalid or expired OTP");
      }

      return { status: 200, message: "OTP verified successfully" };
    } catch (error) {
      console.log(error);

      return { status: 500, message: "Internal Server error" };
    }
  }

  //TODO: Reset Password
  async resetPassword(emailAddress: string, otp: string, newPassword: string) {
    try {
      const user = await userModel.findOne({ email: emailAddress });

      if (!user || user.otp !== otp || new Date() > user.otpExpires!) {
        return { status: 404, message: "Invalid otp or password" };
      }
      console.log(user);

      user.password = await bcrypt.hash(newPassword, 10);
      user.otp = null;
      user.otpExpires = null;

      await user.save();
      return { status: 200, message: "Password updated successfully" };
    } catch (error) {
      console.log(error);
      return { status: 500, message: "Internal Server error" };
    }
  }
}
