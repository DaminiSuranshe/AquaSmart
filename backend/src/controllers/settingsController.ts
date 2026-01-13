import { Request, Response } from "express";
import {
  getSystemSettings,
  updateSystemSettings,
  getCropThresholds,
  updateCropThreshold,
  getSensorThresholds,
  getPumpSchedule
} from "../services/settingsService";
import { successResponse } from "../utils/response";

export async function systemSettings(_req: Request, res: Response) {
  const data = await getSystemSettings();
  res.json(successResponse(data));
}

export async function updateSystem(req: Request, res: Response) {
  const data = await updateSystemSettings(req.body);
  res.json(successResponse(data));
}

export async function cropThresholds(_req: Request, res: Response) {
  const data = await getCropThresholds();
  res.json(successResponse(data));
}

export async function updateCrop(req: Request, res: Response) {
  const cropType = req.params.cropType;
  const data = await updateCropThreshold(cropType, req.body);
  res.json(successResponse(data));
}

export async function sensorThresholds(_req: Request, res: Response) {
  const data = await getSensorThresholds();
  res.json(successResponse(data));
}

export async function pumpSchedule(_req: Request, res: Response) {
  const data = await getPumpSchedule();
  res.json(successResponse(data));
}
