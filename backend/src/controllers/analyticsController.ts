import { Request, Response } from "express";
import {
  getDashboardSummary,
  getEnvironmentalCorrelation,
  getIrrigationTimeline,
  getWeeklyWaterBudget,
  getPredictions
} from "../services/analyticsService";
import { successResponse } from "../utils/response";

export async function dashboard(_req: Request, res: Response) {
  const data = await getDashboardSummary();
  res.json(successResponse(data));
}

export async function correlation(_req: Request, res: Response) {
  const data = await getEnvironmentalCorrelation();
  res.json(successResponse(data));
}

export async function timeline(_req: Request, res: Response) {
  const data = await getIrrigationTimeline();
  res.json(successResponse(data));
}

export async function weeklyBudget(_req: Request, res: Response) {
  const data = await getWeeklyWaterBudget();
  res.json(successResponse(data));
}

export async function predictions(_req: Request, res: Response) {
  const data = await getPredictions();
  res.json(successResponse(data));
}
