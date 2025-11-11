import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

/**
 * Export any JSON data to Excel (default sheet, no styling)
 * @param {Array<Object>} data - JSON array to export
 * @param {string} fileName - Excel file name (default: "data.xlsx")
 * @param {string} sheetName - Sheet name (default: "Sheet1")
 */
export const exportToExcel = async (
  data,
  fileName = "data.xlsx",
  sheetName = "Sheet1"
) => {
  if (!data || data.length === 0) {
    alert("No data to export!");
    return;
  }

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet(sheetName);

  // Auto-generate headers from keys of first object
  const headers = Object.keys(data[0]);
  worksheet.addRow(headers);

  // Add each JSON row
  data.forEach((obj) => worksheet.addRow(Object.values(obj)));

  // Generate file
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  // Trigger download
  saveAs(blob, fileName);
};
