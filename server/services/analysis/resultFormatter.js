const toTable = (columns, rows) => ({ columns, rows });

const resultFormatter = (operation, result, options = {}, datasetColumns = []) => {
  let summary = "Analysis completed successfully.";
  let table;
  let chart;

  switch (operation) {
    case "sum":
      summary = `The total of ${options.column} is ${result}.`;
      break;
    case "average":
      summary = `The average of ${options.column} is ${Number(result.toFixed?.(2) ?? result)}.`;
      break;
    case "minimum":
    case "maximum": {
      const label = operation === "minimum" ? "minimum" : "maximum";
      const value = typeof result === "object" && result !== null ? result.value : result;
      summary = `The ${label} value of ${options.column} is ${value}.`;
      if (result && typeof result === "object" && Array.isArray(result.records)) {
        const people = result.records.map((row) => row[options.valueColumn]).filter(Boolean);
        if (people.length) summary += ` Matching ${options.valueColumn}: ${people.join(", ")}.`;
        table = toTable(datasetColumns, result.records);
      }
      break;
    }
    case "count":
      summary = `Total records: ${result}.`;
      break;
    case "filter":
      summary = `${result.length} record${result.length === 1 ? "" : "s"} matched your filter.`;
      table = toTable(datasetColumns, result.slice(0, 100));
      break;
    case "group": {
      const groupedRows = Object.entries(result).map(([group, records]) => ({
        [options.groupColumn]: group,
        count: records.length
      }));
      summary = `Grouped ${Object.values(result).reduce((sum, rows) => sum + rows.length, 0)} records by ${options.groupColumn}.`;
      table = toTable([options.groupColumn, "count"], groupedRows);
      chart = {
        title: `Records by ${options.groupColumn}`,
        chartType: "bar",
        xKey: "group",
        series: [{ dataKey: "count", label: "Records" }],
        data: groupedRows.map((row) => ({ group: row[options.groupColumn], count: row.count }))
      };
      break;
    }
    case "groupAggregation": {
      const label = `${options.aggregation} of ${options.valueColumn || "records"}`;
      summary = `${options.aggregation} by ${options.groupColumn} completed successfully.`;
      table = toTable([options.groupColumn, label], result.map((row) => ({ [options.groupColumn]: row.group, [label]: row.result })));
      chart = {
        title: `${label} by ${options.groupColumn}`,
        chartType: "bar",
        xKey: "group",
        series: [{ dataKey: "result", label }],
        data: result.map((row) => ({ group: row.group, result: row.result }))
      };
      break;
    }
    case "topN":
      summary = `Showing the ${result.length} ${options.order === "asc" ? "lowest" : "highest"} records by ${options.column}.`;
      table = toTable(datasetColumns, result);
      break;
    case "trend":
      summary = `Trend analysis of ${options.valueColumn} over ${options.dateColumn}.`;
      table = toTable([options.dateColumn, "total"], result.map((row) => ({ [options.dateColumn]: row.date, total: row.total })));
      chart = {
        title: `${options.valueColumn} over time`,
        chartType: "line",
        xKey: "date",
        series: [{ dataKey: "total", label: options.valueColumn }],
        data: result
      };
      break;
    case "columnInfo":
      summary = `The column '${result.column}' contains ${result.dataType} values. It has ${result.totalValues} rows, ${result.emptyValues} empty values, and ${result.uniqueValues} unique values.`;
      table = toTable(["Property", "Value"], Object.entries(result).map(([property, value]) => ({ property, value: Array.isArray(value) ? value.join(", ") : value })));
      break;
    default:
      break;
  }

  return {
    success: true,
    operation,
    result,
    summary,
    ...(table ? { table } : {}),
    ...(chart ? { chart } : {})
  };
};

export default resultFormatter;
