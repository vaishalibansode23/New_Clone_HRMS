import { inject } from "inversify";
import { controller, httpGet, httpPost } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { AuthService } from "./auth.service";
import { Request, Response } from "express";
import { authMiddleware, AuthRequest } from "../middleware/auth.middleware";
import { blacklistModel } from "./blacklistAccessTokenModel";
import { RefreshTokenModel } from './blacklistRefreshTokenModel';

@controller('/api/auth')
export class AuthController{
    constructor(@inject(TYPES.AuthService) private authService:AuthService){}

  //todo:Login User
  @httpPost("/login")
  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      console.log(email, password);
      const user = await this.authService.login(email, password);
    
      const accessToken = user.accessToken;  
      const refreshToken = user.refreshToken;

      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: /*process.env.NODE_ENV === "production"*/ false,
        //sameSite: "Strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });
      //  const jwtAccessToken=`${user.accessToken}`;
      //   res.cookie("token", jwtAccessToken, {
      //   httpOnly: true,
      //   secure: false,
      //   //sameSite: "Lax",
      //   maxAge: 24 * 60 * 60 * 1000
      //     });
      // console.log(jwtAccessToken);
      console.log(user);
      console.log(user.role);
      const Id=user.user?._id;
      console.log("is mongodbId",Id);
      
    //     if(user.role === 'Admin')
    //   {
    //      return res.render("adminDashboard",{
    //   adminId: Id,
    // })
    //   }
    //   else if(user.role == 'Reporting-Manager'){
    //     return res.render("socketTest",{
    //   adminId: Id,
    // })
    //     }
      return res
        .status(user.status)
        .json({ message: user.message, accessToken: user.accessToken , refreshToken:user.refreshToken,role:user.role,data:user.user,isAuthenticated:true });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

   @httpGet("/login")
  async loginPage(req: AuthRequest, res: Response) {
    res.render("loginForm", (err: any, html: any) => {
    if (err) {
      console.error(err);
      res.status(500).send("View rendering error");
    } else {
      res.send(html);
    }
  });
  }

  //todo:Refresh Token
  @httpPost("/refresh-token")
async refreshToken(req: Request, res: Response) {
 // const refreshToken = req.cookies.refreshToken;
  // Get the refresh token from cookies or request body
  const refreshToken = req.cookies.refreshToken ||req.body.refreshToken;
  console.log(refreshToken,"  refresh token");
  try {
        if (!refreshToken) {
    return res.status(401).json({ message: "Refresh token missing" });
  }
   const newAccessToken=await this.authService.newAccessToken(refreshToken);
   res.status(newAccessToken.status).json({message:newAccessToken.message,accessToken:newAccessToken.token});
  } 
  catch (error) {
    res.status(500).json({message:'Internal Server Error'});
  } 
}

  //todo:Logout User
  @httpGet("/logout", authMiddleware)
  async logout(req: AuthRequest, res: Response) {
    try {
      console.log(req.user);
      const blacklistToken=new blacklistModel({
        accessToken:req.token
      });
      await blacklistToken.save();

      const RefreshToken=new RefreshTokenModel({
        refreshToken: req.cookies.refreshToken,
        userId: req.user._id
      })

      await RefreshToken.save();

      // Clear the refresh token cookie
      res.clearCookie("refreshToken");
      res.clearCookie("accessToken");
      console.log("logout successfully");
      await req.user.save();
      res.status(200).json({ message: "Logout Successfully" });
    } catch (error) {
      res.status(500).json({ message: "Internal server Error" ,error});
    }
  }

  //Todo : SendOTP Controller
  @httpPost("/send-otp")
  async sendOTPController(req: AuthRequest, res: Response) {
    try {
      console.log("NNNNNNNNNNNNNNNNNNNNNNNNNNN",req.body);
      
      const { email } = req.body;
      console.log("email",email);
      
      const message = await this.authService.sendOTP(email);
      console.log("message",message);
      
      res.json({ message });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  //Todo : VerifyOTP Controller
  @httpPost("/verify-otp" )
  async verifyOTPController(req: AuthRequest, res: Response) {
    try {
      const { email, otp } = req.body;

      const message = await this.authService.verifyOTP(email, otp);
      console.log("message",message);
      
      res.json({ message });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  //Todo : ResetPassword Controller
  @httpPost("/reset-password")
  async resetPasswordController(req: AuthRequest, res: Response) {
    try {
      const { email, otp, password } = req.body;

      const message = await this.authService.resetPassword(
        email,
        otp,
        password
      );
      res.status(message.status).json({ message: message.message });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}

