import { Request, Response } from "express";
import {
  ingestSensorReading,
  getCurrentSensorData,
  getSensorHistory,
  getSensorHealth
} from "../services/sensorService";
import { SensorType } from "../models/SensorReading";
import { successResponse } from "../utils/response";

export async function ingest(req: Request, res: Response) {
  const { sensorType, value, unit } = req.body;

  const reading = await ingestSensorReading(
    sensorType,
    value,
    unit
  );

  res.status(201).json(successResponse(reading));
}

export async function current(req: Request, res: Response) {
  const data = await getCurrentSensorData();
  res.json(successResponse(data));
}

export async function history(req: Request, res: Response) {
  const sensorType = req.params.sensorType as SensorType;
  const limit = Number(req.query.limit) || 100;

  const data = await getSensorHistory(sensorType, limit);
  res.json(successResponse(data));
}

export async function health(req: Request, res: Response) {
  const data = await getSensorHealth();
  res.json(successResponse(data));
}
