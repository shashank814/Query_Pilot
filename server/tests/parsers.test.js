import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import XLSX from "xlsx";
import csvParser from "../services/dataset/parsers/csvParser.js";
import excelParser from "../services/dataset/parsers/excelParser.js";

const expectedColumns = ["Name", "Department", "City", "Salary", "Sales"];
const sampleRows = [
  ["Name", "Department", "City", "Salary", "Sales"],
  ["Asha", "Engineering", "Kolkata", 50000, 12000],
  ["Ravi", "Sales", "Delhi", 45000, 15000]
];

test("parses CSV headers after leading blank line and BOM", async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "querypilot-csv-"));
  const filePath = path.join(directory, "employees.csv");
  try {
    await fs.writeFile(filePath, `\uFEFF\n${sampleRows.map((row) => row.join(",")).join("\n")}`, "utf8");
    const parsed = csvParser(filePath);
    assert.deepEqual(parsed.columns, expectedColumns);
    assert.equal(parsed.totalRows, 2);
    assert.equal(parsed.data[0].Salary, "50000");
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
});

test("parses first populated Excel worksheet and headers after blank rows", async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "querypilot-xlsx-"));
  const filePath = path.join(directory, "employees.xlsx");
  try {
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.aoa_to_sheet([[null, null], ...sampleRows]);
    XLSX.utils.book_append_sheet(workbook, worksheet, "Employees");
    XLSX.writeFile(workbook, filePath);
    const parsed = excelParser(filePath);
    assert.deepEqual(parsed.columns, expectedColumns);
    assert.equal(parsed.totalRows, 2);
    assert.equal(parsed.data[0].Salary, 50000);
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
});
