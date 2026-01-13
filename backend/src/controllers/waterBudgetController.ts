import { Request, Response } from "express";
import {
  calculateDailyWaterBudget,
  getDailySummary,
  getMonthlySummary,
  getUsageComparison,
  setWaterTarget
} from "../services/waterBudgetService";
import { successResponse } from "../utils/response";

export async function daily(req: Request, res: Response) {
  const date =
    (req.query.date as string) ||
    new Date().toISOString().slice(0, 10);

  const data = await calculateDailyWaterBudget(date);
  res.json(successResponse(data));
}

export async function dailySummary(_req: Request, res: Response) {
  const data = await getDailySummary();
  res.json(successResponse(data));
}

export async function monthly(_req: Request, res: Response) {
  const data = await getMonthlySummary();
  res.json(successResponse(data));
}

export async function comparison(_req: Request, res: Response) {
  const data = await getUsageComparison();
  res.json(successResponse(data));
}

export async function setTarget(req: Request, res: Response) {
  const { target } = req.body;
  const data = await setWaterTarget(target);
  res.json(successResponse(data));
}
