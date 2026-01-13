import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt";
import { AppError } from "../utils/errorClasses";
import { UserRole } from "../models/User";

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    role: UserRole;
  };
}

export function authenticate(
  req: AuthRequest,
  _res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    throw new AppError("Missing Authorization header", 401, "NO_TOKEN");
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    throw new AppError("Invalid token format", 401, "INVALID_TOKEN");
  }

  const payload = verifyAccessToken(token);
  req.user = payload;
  next();
}

export function authorize(roles: UserRole[]) {
  return (req: AuthRequest, _res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw new AppError("Access denied", 403, "FORBIDDEN");
    }
    next();
  };
}
