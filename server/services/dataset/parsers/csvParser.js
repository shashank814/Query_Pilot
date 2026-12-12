import XLSX from "xlsx";
import { readFileSync } from "node:fs";
import rowsToRecords from "./rowsToRecords.js";

const csvParser = (filePath) => {
  let workbook;

  try {
    // Read as UTF-8 text so a leading BOM cannot remove the first header character.
    const csvText = readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");

    workbook = XLSX.read(csvText, {
      type: "string",
      raw: true,
      codepage: 65001,
      cellDates: false
    });
  } catch (error) {
    throw new Error(`Unable to read CSV file: ${error.message}`);
  }

  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];

  if (!worksheet) {
    throw new Error("CSV file is empty or invalid");
  }

  const rows = XLSX.utils.sheet_to_json(worksheet, {
    header: 1,
    defval: null,
    blankrows: false,
    raw: true
  });

  return rowsToRecords(rows, "CSV");
};

export default csvParser;
