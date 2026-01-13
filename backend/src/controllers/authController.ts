import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/authService";
import { successResponse } from "../utils/response";
import { UserRole } from "../models/User";

export async function register(req: Request, res: Response) {
  const { email, password, role } = req.body;

  const user = await registerUser(
    email,
    password,
    role || UserRole.USER
  );

  res.status(201).json(successResponse({
    id: user.id,
    email: user.email,
    role: user.role
  }));
}

export async function login(req: Request, res: Response) {
  const result = await loginUser(req.body.email, req.body.password);
  res.json(successResponse(result));
}
