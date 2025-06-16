import dotenv from "dotenv";
import jwt, { JwtPayload } from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import { userModel } from "../users/user.model"; 
import { blacklistModel } from "../auth/blacklistAccessTokenModel";

dotenv.config();

export interface AuthRequest extends Request {
  user?: any;
  token?: string;
}

export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<any> => {
  let token: string | undefined;

  
  const authHeader = req.header("Authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  }

  
  if (!token && req.cookies?.token) {
    token = req.cookies.token;
  }

  
  if (!token) {
    return res.status(401).json({ message: "Authorization token is required" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;

    if (!decoded || !decoded._id) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    const isblacklisted=await blacklistModel.findOne({token});
    console.log(isblacklisted);
    if(isblacklisted)
    {
        return res.status(401).json({message:"token is blacklisted please login in again"});
    }
    const user = await userModel.findById(decoded._id);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }
    req.user = user;
    req.token = token;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token",error });
  }
};

