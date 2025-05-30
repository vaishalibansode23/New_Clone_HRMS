import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth.middleware";

export const roleWiseAuthrization = (...allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access Denied" });
    }
    next();
  };
};
