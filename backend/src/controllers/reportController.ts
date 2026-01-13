import { Request, Response } from "express";
import {
  getMonthlyReport,
  getCustomReport
} from "../services/reportService";
import {
  generatePDFReport,
  generateExcelReport,
  generateCSVReport
} from "../utils/reportGenerators";
import { logAudit } from "../services/auditService";

export async function monthly(req: Request, res: Response) {
  const month = req.query.month as string;
  const data = await getMonthlyReport(month);

  await logAudit("GENERATE_REPORT", "monthly", month, "system");
  res.json({ success: true, data, timestamp: new Date().toISOString() });
}

export async function custom(req: Request, res: Response) {
  const { start, end } = req.query as any;
  const data = await getCustomReport(start, end);

  await logAudit("GENERATE_REPORT", "custom", `${start}_${end}`, "system");
  res.json({ success: true, data, timestamp: new Date().toISOString() });
}

export async function exportReport(req: Request, res: Response) {
  const format = req.params.format;
  const rows = await getMonthlyReport(
    new Date().toISOString().slice(0, 7)
  );

  if (format === "pdf") {
    return generatePDFReport("AquaSmart_Report", rows, res);
  }

  if (format === "excel") {
    return generateExcelReport("AquaSmart_Report", rows, res);
  }

  if (format === "csv") {
    return generateCSVReport("AquaSmart_Report", rows, res);
  }

  res.status(400).json({ error: "Unsupported format" });
}
