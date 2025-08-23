"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roleWiseAuthrization = void 0;
const roleWiseAuthrization = (...allowedRoles) => {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: "Access Denied" });
        }
        next();
    };
};
exports.roleWiseAuthrization = roleWiseAuthrization;
