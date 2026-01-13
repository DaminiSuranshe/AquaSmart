import { AppDataSource } from "../config/database";
import { SystemSettings } from "../models/SystemSettings";
import { CropThreshold } from "../models/CropThreshold";
import { AppError } from "../utils/errorClasses";

const systemRepo = AppDataSource.getRepository(SystemSettings);
const cropRepo = AppDataSource.getRepository(CropThreshold);

/**
 * SYSTEM SETTINGS
 */
export async function getSystemSettings() {
  const settings = await systemRepo.find();
  return settings[0] || null;
}

export async function updateSystemSettings(payload: Partial<SystemSettings>) {
  let settings = await getSystemSettings();

  if (!settings) {
    settings = systemRepo.create(payload);
  } else {
    systemRepo.merge(settings, payload);
  }

  return systemRepo.save(settings);
}

/**
 * CROP THRESHOLDS
 */
export async function getCropThresholds() {
  return cropRepo.find({ order: { cropType: "ASC" } });
}

export async function updateCropThreshold(
  cropType: string,
  payload: Partial<CropThreshold>
) {
  let crop = await cropRepo.findOne({ where: { cropType } });

  if (!crop) {
    crop = cropRepo.create({ cropType, ...payload });
  } else {
    cropRepo.merge(crop, payload);
  }

  return cropRepo.save(crop);
}

/**
 * SENSOR THRESHOLDS (Phase-1 static)
 */
export async function getSensorThresholds() {
  return {
    moisture: { danger: 35, warning: 50 },
    temperature: { warning: 28, danger: 32 },
    humidity: { min: 50, max: 80 },
    light: { warning: 800, danger: 1000 }
  };
}

/**
 * PUMP SCHEDULE (Phase-1 static)
 */
export async function getPumpSchedule() {
  return {
    enabled: true,
    preferredWindows: [
      { start: "05:00", end: "08:00" },
      { start: "18:00", end: "21:00" }
    ]
  };
}
