import { AppDataSource } from "../config/database";
import { SensorReading, SensorType } from "../models/SensorReading";
import { IrrigationCycle } from "../models/IrrigationCycle";
import { WaterBudget } from "../models/WaterBudget";
import {
  calculateCorrelation,
  calculateCO2Savings
} from "../utils/analyticsCalculations";

const sensorRepo = AppDataSource.getRepository(SensorReading);
const irrigationRepo = AppDataSource.getRepository(IrrigationCycle);
const waterRepo = AppDataSource.getRepository(WaterBudget);

/**
 * Dashboard summary cards
 */
export async function getDashboardSummary() {
  const totalWater = await waterRepo.find();
  const totalSaved = totalWater.reduce((s, r) => s + r.savedLiters, 0);

  const cycles = await irrigationRepo.count();

  return {
    totalCycles: cycles,
    waterSavedLiters: totalSaved,
    co2SavedKg: calculateCO2Savings(totalSaved),
    efficiency:
      totalWater.length === 0
        ? 0
        : totalWater.reduce((s, r) => s + r.efficiencyPercent, 0) /
          totalWater.length
  };
}

/**
 * Timeline analytics for charts
 */
export async function getIrrigationTimeline() {
  const readings = await sensorRepo.find({
    order: { recordedAt: "ASC" },
    take: 200
  });

  const cycles = await irrigationRepo.find();

  return readings.map(r => ({
    timestamp: r.recordedAt,
    moisture:
      r.sensorType === SensorType.MOISTURE ? r.value : null,
    temperature:
      r.sensorType === SensorType.TEMPERATURE ? r.value : null,
    humidity:
      r.sensorType === SensorType.HUMIDITY ? r.value : null,
    light:
      r.sensorType === SensorType.LIGHT ? r.value : null,
    pumpState: cycles.some(
      c =>
        c.startTime &&
        c.endTime &&
        r.recordedAt >= c.startTime &&
        r.recordedAt <= c.endTime
    ),
    irrigationTriggered: cycles.some(
      c => c.startTime && r.recordedAt >= c.startTime
    )
  }));
}

/**
 * Environmental correlation
 */
export async function getEnvironmentalCorrelation() {
  const moisture = await sensorRepo.find({
    where: { sensorType: SensorType.MOISTURE },
    take: 50
  });
  const temperature = await sensorRepo.find({
    where: { sensorType: SensorType.TEMPERATURE },
    take: 50
  });

  return {
    moistureTemperature: calculateCorrelation(
      moisture.map(m => m.value),
      temperature.map(t => t.value)
    )
  };
}

/**
 * Weekly water budget visualization
 */
export async function getWeeklyWaterBudget() {
  const records = await waterRepo.find({
    order: { date: "DESC" },
    take: 7
  });

  return records.reverse().map(r => ({
    date: r.date,
    traditionalUsage: r.traditionalUsage,
    optimizedUsage: r.optimizedUsage,
    efficiencyPercent: r.efficiencyPercent
  }));
}

/**
 * Predictions (Phase-1 stub)
 */
export async function getPredictions() {
  return {
    nextIrrigationInHours: 6,
    expectedWaterUsage: 120,
    confidence: 0.72
  };
}
