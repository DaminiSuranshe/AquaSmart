import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "./environment";

import { User } from "../models/User";
import { SensorReading } from "../models/SensorReading";
import { SensorAggregate } from "../models/SensorAggregate";
import { IrrigationCycle } from "../models/IrrigationCycle";
import { CropThreshold } from "../models/CropThreshold";
import { SystemSettings } from "../models/SystemSettings";
import { WaterBudget } from "../models/WaterBudget";
import { AuditLog } from "../models/AuditLog";
import { AnalyticsSnapshot } from "../models/AnalyticsSnapshot";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: env.databaseUrl,
  synchronize: false, // ALWAYS false in production
  logging: false,
  entities: [
    User,
    SensorReading,
    SensorAggregate,
    IrrigationCycle,
    CropThreshold,
    SystemSettings,
    WaterBudget,
    AuditLog,
    AnalyticsSnapshot
  ],
  migrations: ["src/migrations/*.ts"]
});
