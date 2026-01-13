import { AppDataSource } from "../config/database";
import { WaterBudget } from "../models/WaterBudget";
import { IrrigationCycle } from "../models/IrrigationCycle";

const waterRepo = AppDataSource.getRepository(WaterBudget);
const irrigationRepo = AppDataSource.getRepository(IrrigationCycle);

export async function getMonthlyReport(month: string) {
  return waterRepo
    .createQueryBuilder("w")
    .where("w.date LIKE :month", { month: `${month}%` })
    .getMany();
}

export async function getCustomReport(start: string, end: string) {
  const water = await waterRepo
    .createQueryBuilder("w")
    .where("w.date BETWEEN :start AND :end", { start, end })
    .getMany();

  const irrigation = await irrigationRepo
    .createQueryBuilder("i")
    .where("i.createdAt BETWEEN :start AND :end", { start, end })
    .getMany();

  return { water, irrigation };
}
