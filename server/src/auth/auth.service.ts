import dotenv from "dotenv";
dotenv.config();
import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { AuthRepo } from "./auth.repo";
import jwt, { JwtPayload } from "jsonwebtoken";
import { userModel } from "../users/user.model";
import { generateOTP } from "../utils/otp.util";
import { sendMail } from "../utils/mailer.config";
import { RefreshTokenModel } from './blacklistRefreshTokenModel';

@injectable()
export class AuthService {
  newAccessToken = async (refreshToken: any) => {
    try {
        const isblacklistedReshToken = await RefreshTokenModel.findOne({refreshToken});
        if(!isblacklistedReshToken){
        const payload = jwt.verify(
          refreshToken,
          process.env.REFRESH_TOKEN_SECRET as string
        ) as JwtPayload;
    
        const user = await userModel.findById(payload._id);
        if (!user) {
          return {status:401,message: "Invalid refresh token" };
        }
        const newAccessToken = jwt.sign(
          { _id: user._id, role: user.role },
          process.env.JWT_SECRET as string,
          { expiresIn: "9h" }
        );
        return {status:200,message:'Success',token: newAccessToken };
      }
      else{
        return {status:401,message:'Refresh Token is blacklisted please login again'};
      } 
    }catch (error) {
        return {status:500, message: "Internal Server Error"};
      }
      const newAccessToken = jwt.sign(
        { _id: user._id, role: user.role },
        process.env.JWT_SECRET as string,
        { expiresIn: "15m" }
      );
      return { status: 200, message: "Success", token: newAccessToken };
    } catch (error) {
      return { status: 500, message: "Internal Server Error" };
    }
  };
  constructor(@inject(TYPES.AuthRepo) private authRepo: AuthRepo) {}
  login = async (email: string, password: string) => {
    return await this.authRepo.login(email, password);
  };

  //Todo : Service for SendOTP
  async sendOTP(emailAddress: string) {
    const result = await this.authRepo.sendOtp(emailAddress);

    if (result?.status == 200) {
      console.log(result.status);
      console.log(emailAddress);

      const subject = "Complete Your Profile";
      const html = `<p>Your OTP is: ${result.otp}. It is valid for 10 minutes.</b></p>`;

      await sendMail(emailAddress, subject, html);
      return { message: "Otp sent succesfully" };
    }
    return result;
  }

  //Todo : Service for VerifyOTP
  async verifyOTP(emailAddress: string, otp: string) {
    const result = await this.authRepo.verifyOtp(emailAddress, otp);
    return result;
  }

  //Todo : Service for ResetPassword
  async resetPassword(emailAddress: string, otp: string, newPassword: string) {
    const result = await this.authRepo.resetPassword(
      emailAddress,
      otp,
      newPassword
    );
    return result;
  }
}
