import { Request, Response } from "express";
import {
  getCurrentIrrigationStatus,
  triggerIrrigation,
  stopIrrigation,
  getIrrigationHistory
} from "../services/irrigationService";
import { successResponse } from "../utils/response";

export async function currentStatus(_req: Request, res: Response) {
  const status = await getCurrentIrrigationStatus();
  res.json(successResponse(status));
}

export async function manualTrigger(req: Request, res: Response) {
  const cycle = await triggerIrrigation("manual");
  res.status(201).json(successResponse(cycle));
}

export async function stop(req: Request, res: Response) {
  await stopIrrigation();
  res.json(successResponse({ stopped: true }));
}

export async function history(req: Request, res: Response) {
  const page = Number(req.query.page) || 1;
  const limit = Math.min(Number(req.query.limit) || 20, 100);

  const result = await getIrrigationHistory(page, limit);

  res.json({
    success: true,
    data: result.data,
    pagination: {
      page,
      limit,
      total: result.total,
      totalPages: Math.ceil(result.total / limit)
    },
    timestamp: new Date().toISOString()
  });
}
