import {
  calculateSum,
  calculateAverage,
  calculateMinimum,
  calculateMaximum,
  calculateCount,
  filterRecords,
  groupBy,
  calculateGroupAggregation,
  getTopN,
  calculateTrend
} from "./aggregate.js";
import validateAnalysis from "./validateAnalysis.js";
import resultFormatter from "./resultFormatter.js";

const analysisService = (data, columns, operation, options = {}) => {
  validateAnalysis(data, columns, operation, options);

  const { column, groupColumn, valueColumn, operator, value, limit, order, dateColumn } = options;
  let result;

  switch (operation) {
    case "sum":
      result = calculateSum(data, column);
      break;
    case "average":
      result = calculateAverage(data, column);
      break;
    case "minimum": {
      const extreme = calculateMinimum(data, column);
      result = options.valueColumn
        ? { value: extreme, records: data.filter((row) => Number(row[column]) === extreme) }
        : extreme;
      break;
    }
    case "maximum": {
      const extreme = calculateMaximum(data, column);
      result = options.valueColumn
        ? { value: extreme, records: data.filter((row) => Number(row[column]) === extreme) }
        : extreme;
      break;
    }
    case "count":
      result = calculateCount(data);
      break;
    case "filter":
      result = filterRecords(data, column, operator, value);
      break;
    case "group":
      result = groupBy(data, groupColumn);
      break;
    case "groupAggregation":
      result = calculateGroupAggregation(data, groupColumn, valueColumn, options.aggregation);
      break;
    case "topN":
      result = getTopN(data, column, limit, order);
      break;
    case "trend":
      result = calculateTrend(data, dateColumn, valueColumn);
      break;
    case "columnInfo": {
      const values = data.map((row) => row?.[column]);
      const presentValues = values.filter((item) => item !== null && item !== undefined && item !== "");
      const numeric = presentValues.length > 0 && presentValues.every((item) => Number.isFinite(Number(item)));
      result = {
        column,
        dataType: numeric ? "number" : "string",
        totalValues: values.length,
        emptyValues: values.length - presentValues.length,
        uniqueValues: new Set(presentValues.map(String)).size,
        sampleValues: [...new Set(presentValues.map(String))].slice(0, 5)
      };
      break;
    }
    default:
      throw new Error(`Unsupported analysis operation: ${operation}`);
  }

  return resultFormatter(operation, result, options, columns);
};

export default analysisService;
