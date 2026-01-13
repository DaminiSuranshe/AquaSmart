import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import { env } from "../config/environment";

export function initSocket(server: any) {
  const io = new Server(server, {
    cors: { origin: env.corsOrigin }
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error("Unauthorized"));

    try {
      jwt.verify(token, env.jwt.accessSecret);
      next();
    } catch {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", socket => {
    console.log("🔌 Client connected");

    socket.on("disconnect", () => {
      console.log("❌ Client disconnected");
    });
  });

  return io;
}
