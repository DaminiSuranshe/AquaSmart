import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/environment";
import authRoutes from "./routes/authRoutes";
import sensorRoutes from "./routes/sensorRoutes";
import irrigationRoutes from "./routes/irrigationRoutes";
import waterBudgetRoutes from "./routes/waterBudgetRoutes";
import settingsRoutes from "./routes/settingsRoutes";
import analyticsRoutes from "./routes/analyticsRoutes";
import reportRoutes from "./routes/reportRoutes";

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/sensors", sensorRoutes);
app.use("/api/irrigation", irrigationRoutes);
app.use("/api/water-budget", waterBudgetRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/reports", reportRoutes);

app.get("/health", (_, res) => {
  res.json({ success: true, status: "OK", timestamp: new Date().toISOString() });
});
