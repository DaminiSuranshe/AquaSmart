import { AppDataSource } from "../config/database";
import { WaterBudget } from "../models/WaterBudget";
import { IrrigationCycle } from "../models/IrrigationCycle";
import { calculateWaterEfficiency } from "../utils/waterCalculations";
import { AppError } from "../utils/errorClasses";

const waterRepo = AppDataSource.getRepository(WaterBudget);
const irrigationRepo = AppDataSource.getRepository(IrrigationCycle);

/**
 * Calculate and store daily water usage
 */
export async function calculateDailyWaterBudget(date: string) {
  const existing = await waterRepo.findOne({ where: { date } });
  if (existing) return existing;

  const cycles = await irrigationRepo.find({
    where: {},
  });

  const dailyUsage = cycles.reduce(
    (sum, c) => sum + (c.waterUsedLiters || 0),
    0
  );

  // Fixed baseline (traditional irrigation assumption)
  const IDEAL_DAILY_USAGE = 500; // liters

  const efficiency = calculateWaterEfficiency(
    IDEAL_DAILY_USAGE,
    dailyUsage,
    1
  );

  const record = waterRepo.create({
    date,
    ...efficiency
  });

  await waterRepo.save(record);
  return record;
}

/**
 * Daily summary
 */
export async function getDailySummary() {
  return waterRepo.find({ order: { date: "DESC" } });
}

/**
 * Monthly aggregation
 */
export async function getMonthlySummary() {
  const records = await waterRepo.find();

  const monthly: Record<string, any> = {};

  for (const r of records) {
    const month = r.date.slice(0, 7); // YYYY-MM
    if (!monthly[month]) {
      monthly[month] = {
        traditionalUsage: 0,
        optimizedUsage: 0,
        savedLiters: 0
      };
    }

    monthly[month].traditionalUsage += r.traditionalUsage;
    monthly[month].optimizedUsage += r.optimizedUsage;
    monthly[month].savedLiters += r.savedLiters;
  }

  return Object.entries(monthly).map(([month, data]) => ({
    month,
    ...data,
    efficiencyPercent:
      data.traditionalUsage === 0
        ? 0
        : (data.savedLiters / data.traditionalUsage) * 100
  }));
}

/**
 * Comparison endpoint
 */
export async function getUsageComparison() {
  const records = await waterRepo.find({ order: { date: "DESC" }, take: 7 });

  return records.map(r => ({
    date: r.date,
    traditionalUsage: r.traditionalUsage,
    optimizedUsage: r.optimizedUsage,
    savedLiters: r.savedLiters,
    efficiencyPercent: r.efficiencyPercent
  }));
}

/**
 * Set water usage target (future-ready)
 */
export async function setWaterTarget(_target: number) {
  // Phase 1: stored in memory / config
  if (_target <= 0) {
    throw new AppError("Invalid target", 400, "INVALID_TARGET");
  }

  return { target: _target };
}
