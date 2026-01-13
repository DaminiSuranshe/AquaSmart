import { AppDataSource } from "../config/database";
import {
  IrrigationCycle,
  IrrigationStage
} from "../models/IrrigationCycle";
import { SensorType } from "../models/SensorReading";
import { evaluateEnvironmentalConditions } from "../utils/irrigationLogic";
import { AppError } from "../utils/errorClasses";
import { ingestSensorReading } from "./sensorService";

const irrigationRepo = AppDataSource.getRepository(IrrigationCycle);

let activeCycle: IrrigationCycle | null = null;

/**
 * Get current irrigation status
 */
export async function getCurrentIrrigationStatus() {
  return activeCycle;
}

/**
 * Trigger irrigation cycle automatically or manually
 */
export async function triggerIrrigation(reason: string) {
  if (activeCycle && activeCycle.stage !== IrrigationStage.IDLE) {
    throw new AppError(
      "Irrigation cycle already in progress",
      409,
      "IRRIGATION_ACTIVE"
    );
  }

  // Simulated environmental readings (Phase 1)
  const temperature = 28 + Math.random() * 8;
  const light = 700 + Math.random() * 500;

  const override = evaluateEnvironmentalConditions(temperature, light);

  const cycle = irrigationRepo.create({
    stage: IrrigationStage.IRRIGATING,
    isPumpOn: !override,
    startTime: new Date(),
    triggerReason: reason,
    environmentOverride: override
  });

  await irrigationRepo.save(cycle);
  activeCycle = cycle;

  // Persist snapshot readings
  await ingestSensorReading(SensorType.TEMPERATURE, temperature, "°C");
  await ingestSensorReading(SensorType.LIGHT, light, "Lux");

  // State machine execution
  advanceCycle(cycle);

  return cycle;
}

/**
 * Stop irrigation immediately
 */
export async function stopIrrigation() {
  if (!activeCycle) {
    throw new AppError("No active irrigation cycle", 400, "NO_ACTIVE_CYCLE");
  }

  activeCycle.stage = IrrigationStage.COMPLETE;
  activeCycle.isPumpOn = false;
  activeCycle.endTime = new Date();
  activeCycle.durationSeconds =
    (activeCycle.endTime.getTime() -
      activeCycle.startTime!.getTime()) /
    1000;

  await irrigationRepo.save(activeCycle);
  activeCycle = null;
}

/**
 * Internal state machine progression
 */
async function advanceCycle(cycle: IrrigationCycle) {
  // After 5s → ANALYZING
  setTimeout(async () => {
    cycle.stage = IrrigationStage.ANALYZING;
    await irrigationRepo.save(cycle);
  }, 5000);

  // After 10s → FINALIZING
  setTimeout(async () => {
    cycle.stage = IrrigationStage.FINALIZING;
    await irrigationRepo.save(cycle);
  }, 10000);

  // After 15s → COMPLETE
  setTimeout(async () => {
    cycle.stage = IrrigationStage.COMPLETE;
    cycle.isPumpOn = false;
    cycle.endTime = new Date();
    cycle.durationSeconds =
      (cycle.endTime.getTime() -
        cycle.startTime!.getTime()) /
      1000;

    cycle.waterUsedLiters = cycle.durationSeconds * 0.4; // simulated pump rate

    await irrigationRepo.save(cycle);
  }, 15000);

  // After 18s → IDLE
  setTimeout(async () => {
    activeCycle = null;
  }, 18000);
}

/**
 * Irrigation history
 */
export async function getIrrigationHistory(page: number, limit: number) {
  const [data, total] = await irrigationRepo.findAndCount({
    order: { createdAt: "DESC" },
    skip: (page - 1) * limit,
    take: limit
  });

  return { data, total };
}
