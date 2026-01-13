import { AppDataSource } from "../config/database";
import { User, UserRole } from "../models/User";
import { hashPassword, comparePassword } from "../utils/password";
import {
  generateAccessToken,
  generateRefreshToken
} from "../utils/jwt";
import { AppError } from "../utils/errorClasses";

const userRepo = AppDataSource.getRepository(User);

export async function registerUser(
  email: string,
  password: string,
  role: UserRole = UserRole.USER
) {
  const existing = await userRepo.findOne({ where: { email } });
  if (existing) {
    throw new AppError("Email already registered", 409, "EMAIL_EXISTS");
  }

  const passwordHash = await hashPassword(password);

  const user = userRepo.create({
    email,
    passwordHash,
    role
  });

  await userRepo.save(user);

  return user;
}

export async function loginUser(email: string, password: string) {
  const user = await userRepo.findOne({ where: { email } });

  if (!user || !user.isActive) {
    throw new AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
  }

  const valid = await comparePassword(password, user.passwordHash);
  if (!valid) {
    throw new AppError("Invalid credentials", 401, "INVALID_CREDENTIALS");
  }

  const payload = { userId: user.id, role: user.role };

  return {
    accessToken: generateAccessToken(payload),
    refreshToken: generateRefreshToken(payload),
    user: {
      id: user.id,
      email: user.email,
      role: user.role
    }
  };
}
