import dotenv from 'dotenv'
dotenv.config();
import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { AuthRepo } from "./auth.repo";
import jwt, { JwtPayload } from 'jsonwebtoken'
import { userModel } from "../users/user.model";

@injectable()
export class AuthService{
  newAccessToken = async (refreshToken: any) =>{
    try {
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
          { expiresIn: "15m" }
        );
        return {status:200,message:'Success',token: newAccessToken };
      } catch (error) {
        return {status:500, message: "Internal Server Error"};
      }
  }
constructor(@inject(TYPES.AuthRepo) private authRepo:AuthRepo){}
 login = async (email: string, password: string) => {
  
    return await this.authRepo.login(email, password);
    
  };
}