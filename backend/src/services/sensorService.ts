import { AppDataSource } from "../config/database";
import { SensorReading, SensorType } from "../models/SensorReading";
import { calculateSensorStatus } from "../utils/sensorStatus";

const sensorRepo = AppDataSource.getRepository(SensorReading);

/**
 * Save a new sensor reading
 */
export async function ingestSensorReading(
  sensorType: SensorType,
  value: number,
  unit: string,
  source: string = "simulated"
) {
  const reading = sensorRepo.create({
    sensorType,
    value,
    unit,
    source,
    recordedAt: new Date()
  });

  await sensorRepo.save(reading);
  return reading;
}

/**
 * Get latest reading per sensor type
 */
export async function getCurrentSensorData() {
  const result: any = {};

  for (const type of Object.values(SensorType)) {
    const latest = await sensorRepo.findOne({
      where: { sensorType: type },
      order: { recordedAt: "DESC" }
    });

    if (!latest) continue;

    const trend = await sensorRepo.find({
      where: { sensorType: type },
      order: { recordedAt: "DESC" },
      take: 6
    });

    result[type] = {
      value: latest.value,
      trend: trend.reverse().map(r => r.value),
      status: calculateSensorStatus(type, latest.value)
    };
  }

  return result;
}

/**
 * Historical sensor data
 */
export async function getSensorHistory(
  sensorType: SensorType,
  limit: number = 100
) {
  return sensorRepo.find({
    where: { sensorType },
    order: { recordedAt: "DESC" },
    take: limit
  });
}

/**
 * Sensor health check
 */
export async function getSensorHealth() {
  const now = Date.now();
  const health: any = {};

  for (const type of Object.values(SensorType)) {
    const latest = await sensorRepo.findOne({
      where: { sensorType: type },
      order: { recordedAt: "DESC" }
    });

    if (!latest) {
      health[type] = "offline";
      continue;
    }

    const diff = now - new Date(latest.recordedAt).getTime();
    health[type] = diff < 60_000 ? "online" : "delayed";
  }

  return health;
}
