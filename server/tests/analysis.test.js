import test from "node:test";
import assert from "node:assert/strict";
import analysisService from "../services/analysis/analysisService.js";

const data = [
  { Name: "Asha", Department: "Engineering", City: "Kolkata", Salary: 50000, Sales: 12000 },
  { Name: "Ravi", Department: "Sales", City: "Delhi", Salary: 45000, Sales: 15000 },
  { Name: "Neha", Department: "Engineering", City: "Bangalore", Salary: 60000, Sales: 18000 },
  { Name: "Arjun", Department: "HR", City: "Kolkata", Salary: 40000, Sales: 9000 },
  { Name: "Priya", Department: "Sales", City: "Mumbai", Salary: 55000, Sales: 16000 },
  { Name: "Karan", Department: "Engineering", City: "Delhi", Salary: 65000, Sales: 20000 },
  { Name: "Meera", Department: "HR", City: "Mumbai", Salary: 42000, Sales: 11000 },
  { Name: "Ishaan", Department: "Sales", City: "Bangalore", Salary: 48000, Sales: 14000 }
];
const columns = ["Name", "Department", "City", "Salary", "Sales"];

test("calculates total and average salary", () => {
  assert.equal(analysisService(data, columns, "sum", { column: "Salary" }).result, 405000);
  assert.equal(analysisService(data, columns, "average", { column: "Salary" }).result, 50625);
});

test("finds minimum and maximum salary and employee names", () => {
  const minimum = analysisService(data, columns, "minimum", { column: "Salary", valueColumn: "Name" });
  const maximum = analysisService(data, columns, "maximum", { column: "Salary", valueColumn: "Name" });
  assert.equal(minimum.result.value, 40000);
  assert.deepEqual(minimum.result.records.map((row) => row.Name), ["Arjun"]);
  assert.equal(maximum.result.value, 65000);
  assert.deepEqual(maximum.result.records.map((row) => row.Name), ["Karan"]);
});

test("calculates sales and grouped sales", () => {
  assert.equal(analysisService(data, columns, "sum", { column: "Sales" }).result, 115000);
  const grouped = analysisService(data, columns, "groupAggregation", {
    groupColumn: "Department", valueColumn: "Sales", aggregation: "sum"
  });
  assert.deepEqual(grouped.result, [
    { group: "Engineering", result: 50000 },
    { group: "Sales", result: 45000 },
    { group: "HR", result: 20000 }
  ]);
  assert.equal(grouped.chart.chartType, "bar");
  assert.equal(grouped.table.rows[0].Department, "Engineering");
  assert.equal(grouped.table.rows[0]["sum of Sales"], 50000);
});

test("filters rows and builds a table", () => {
  const result = analysisService(data, columns, "filter", {
    column: "City", operator: "equals", value: "Kolkata"
  });
  assert.equal(result.result.length, 2);
  assert.equal(result.table.rows.length, 2);
});

test("supports count and column information", () => {
  assert.equal(analysisService(data, columns, "count").result, 8);
  const info = analysisService(data, columns, "columnInfo", { column: "Salary" });
  assert.equal(info.result.dataType, "number");
  assert.equal(info.result.uniqueValues, 8);
});

test("returns top-N rows", () => {
  const top = analysisService(data, columns, "topN", { column: "Salary", limit: 2, order: "desc" });
  assert.deepEqual(top.result.map((row) => row.Name), ["Karan", "Neha"]);
});


test("builds a trend chart from date and numeric columns", () => {
  const datedRows = [
    { Day: "2026-01-01", Sales: 10 },
    { Day: "2026-01-02", Sales: 20 },
    { Day: "2026-01-03", Sales: 5 }
  ];
  const result = analysisService(datedRows, ["Day", "Sales"], "trend", {
    dateColumn: "Day", valueColumn: "Sales"
  });
  assert.equal(result.chart.chartType, "line");
  assert.deepEqual(result.result, [
    { date: "2026-01-01", total: 10 },
    { date: "2026-01-02", total: 20 },
    { date: "2026-01-03", total: 5 }
  ]);
  assert.equal(result.table.rows[0].Day, "2026-01-01");
});
