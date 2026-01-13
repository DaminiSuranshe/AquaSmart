import PDFDocument from "pdfkit";
import ExcelJS from "exceljs";

export async function generatePDFReport(
  title: string,
  rows: any[],
  res: any
) {
  const doc = new PDFDocument();
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=${title}.pdf`);

  doc.pipe(res);

  doc.fontSize(18).text(title, { align: "center" });
  doc.moveDown();

  rows.forEach(row => {
    doc.fontSize(10).text(JSON.stringify(row));
    doc.moveDown(0.5);
  });

  doc.end();
}

export async function generateExcelReport(
  title: string,
  rows: any[],
  res: any
) {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Report");

  if (rows.length > 0) {
    sheet.columns = Object.keys(rows[0]).map(key => ({
      header: key,
      key
    }));
    rows.forEach(r => sheet.addRow(r));
  }

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=${title}.xlsx`
  );

  await workbook.xlsx.write(res);
  res.end();
}

export function generateCSVReport(title: string, rows: any[], res: any) {
  const headers = Object.keys(rows[0] || {}).join(",");
  const csv = rows.map(r => Object.values(r).join(",")).join("\n");

  res.setHeader("Content-Type", "text/csv");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=${title}.csv`
  );

  res.send(`${headers}\n${csv}`);
}
