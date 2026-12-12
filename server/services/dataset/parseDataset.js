import path from "path";
import pdfParser from "./parsers/pdfParser.js";
import csvParser from "./parsers/csvParser.js";
import excelParser from "./parsers/excelParser.js";

const parseDataset = async (filePath) => {
  const extension = path.extname(filePath).toLowerCase();

  if (extension === ".pdf") {
    const pdfData = await pdfParser(filePath);

    return {
      fileType: "pdf",
      data: [],
      columns: [],
      totalRows: 0,
      totalColumns: 0,
      extractedText: pdfData.extractedText,
      totalPages: pdfData.totalPages
    };
  }

  if (extension === ".csv") {
    return {
      fileType: "csv",
      ...csvParser(filePath),
      extractedText: "",
      totalPages: 0
    };
  }

  if (extension === ".xlsx") {
    return {
      fileType: "xlsx",
      ...excelParser(filePath),
      extractedText: "",
      totalPages: 0
    };
  }

  throw new Error("Unsupported file format. Please upload CSV, XLSX, or PDF.");
};

export default parseDataset;
