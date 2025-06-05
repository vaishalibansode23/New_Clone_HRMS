import { inject } from "inversify";
import { controller, httpGet, httpPost } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { AuthService } from "./auth.service";
import { Request, Response } from "express";
import { authMiddleware, AuthRequest } from "../middleware/auth.middleware";
import { blacklistModel } from "./blacklistModel";

@controller("/api/auth")
export class AuthController {
  constructor(@inject(TYPES.AuthService) private authService: AuthService) {}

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
      console.log(user.role);
      return res
        .status(user.status)
        .json({
          message: user.message,
          accessToken: user.accessToken,
          refreshToken: user.refreshToken,
          role: user.role,
        });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
  //todo:Refresh Token
  @httpPost("/refresh-token")
  async refreshToken(req: Request, res: Response) {
    const refreshToken = req.cookies.refreshToken;
    try {
      if (!refreshToken) {
        return res.status(401).json({ message: "Refresh token missing" });
      }
      const newAccessToken = await this.authService.newAccessToken(
        refreshToken
      );
      res
        .status(newAccessToken.status)
        .json({
          message: newAccessToken.message,
          accessToken: newAccessToken.token,
        });
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo:Logout User
  @httpGet("/logout", authMiddleware)
  async logout(req: AuthRequest, res: Response) {
    try {
      console.log(req.user);
      const blacklistToken = new blacklistModel({
        token: req.token,
      });
      await blacklistToken.save();
      res.clearCookie("token");
      console.log("logout successfully");
      await req.user.save();
      res.status(200).json({ message: "Logout Successfully" });
    } catch (error) {
      res.status(500).json({ message: "Internal server Error" });
    }
  }

  //Todo : SendOTP Controller
  @httpPost("/send-otp", authMiddleware)
  async sendOTPController(req: AuthRequest, res: Response) {
    try {
      const { email } = req.body;
      const message = await this.authService.sendOTP(email);
      res.json({ message });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  //Todo : VerifyOTP Controller
  @httpPost("/verify-otp", authMiddleware)
  async verifyOTPController(req: AuthRequest, res: Response) {
    try {
      const { email, otp } = req.body;

      const message = await this.authService.verifyOTP(email, otp);
      res.json({ message });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  //Todo : ResetPassword Controller
  @httpPost("/reset-password", authMiddleware)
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
