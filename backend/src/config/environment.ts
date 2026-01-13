import dotenv from "dotenv";
import type { SignOptions } from "jsonwebtoken";

dotenv.config();

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`❌ Missing environment variable: ${name}`);
  }
  return value;
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 4000),

  databaseUrl: required("DATABASE_URL"),

  jwt: {
    accessSecret: required("JWT_ACCESS_SECRET"),
    refreshSecret: required("JWT_REFRESH_SECRET"),
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN as SignOptions["expiresIn"],
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN as SignOptions["expiresIn"]
  },

  corsOrigin: process.env.CORS_ORIGIN ?? "*"
};
