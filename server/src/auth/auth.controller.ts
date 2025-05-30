import { inject } from "inversify";
import { controller, httpGet, httpPost } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { AuthService } from "./auth.service";
import { Request, Response } from "express";
import { authMiddleware, AuthRequest } from "../middleware/auth.middleware";
import { blacklistModel } from "./blacklistModel";

@controller('/hrms_interglade')
export class AuthController{
    constructor(@inject(TYPES.AuthService) private authService:AuthService){}

 //todo:Login User
@httpPost("/login")
  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      console.log(email,password);
      const user = await this.authService.login(email, password);
       const jwtToken=`${user.token}`;
        res.cookie("token", jwtToken, {
        httpOnly: true,
        secure: false,           
        //sameSite: "Lax", 
        maxAge: 24 * 60 * 60 * 1000 
          });
      console.log(jwtToken);
      console.log(user.role);
    //   if(user.role === 'Admin')
    //   {
    //      return res.render("adminDashboard",{
    //   adminEmail: "vaishaliinterglade@gmail.com",
    // })
    //   }
    //   console.log("admin response")
      return res
        .status(user.status)
        .json({ message: user.message, token: user.token });
    } catch (error) {
      console.log(error)
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //todo:Logout User
   @httpGet("/logout", authMiddleware)
  async logout(req: AuthRequest, res: Response) {
    try {
      console.log(req.user);
      const blacklistToken=new blacklistModel({
        token:req.token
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
}