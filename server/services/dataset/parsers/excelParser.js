import XLSX from "xlsx";
import rowsToRecords from "./rowsToRecords.js";

const excelParser = (filePath) => {
  let workbook;

  try {
    workbook = XLSX.readFile(filePath, {
      cellDates: false
    });
  } catch (error) {
    throw new Error(`Unable to read Excel file: ${error.message}`);
  }

  if (!workbook.SheetNames.length) {
    throw new Error("Excel file does not contain any worksheets");
  }

  // Use the first worksheet that contains actual data.
  let rows = [];

  for (const sheetName of workbook.SheetNames) {
    const worksheet = workbook.Sheets[sheetName];

    if (!worksheet) continue;

    const sheetRows = XLSX.utils.sheet_to_json(worksheet, {
      header: 1,
      defval: null,
      blankrows: false,
      raw: true
    });

    if (sheetRows.some((row) =>
      Array.isArray(row) && row.some((cell) =>
        cell !== null && cell !== undefined && String(cell).trim() !== ""
      )
    )) {
      rows = sheetRows;
      break;
    }
  }

  return rowsToRecords(rows, "Excel");
};

export default excelParser;
