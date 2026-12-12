const validateAnalysis = (data, columns, operation, options = {}) => {
  const validOperations = [
    "sum", "average", "minimum", "maximum", "count", "filter",
    "group", "groupAggregation", "topN", "trend", "columnInfo"
  ];

  if (!validOperations.includes(operation)) {
    throw new Error(`Invalid analysis operation: ${operation}`);
  }
  if (!Array.isArray(data) || !Array.isArray(columns)) {
    throw new Error("Dataset rows and columns must be valid arrays");
  }

  const checkColumn = (column) => {
    if (typeof column !== "string" || !columns.includes(column)) {
      throw new Error(`Column '${column ?? ""}' does not exist`);
    }
  };

  const checkNumericColumn = (column, errorMessage) => {
    const values = data
      .map((row) => row?.[column])
      .filter((value) => value !== null && value !== undefined && value !== "");

    if (values.length === 0) {
      throw new Error(`Column '${column}' does not contain numeric values`);
    }

    if (values.some((value) => !Number.isFinite(Number(value)))) {
      throw new Error(errorMessage);
    }
  };

  if (["sum", "average", "minimum", "maximum", "topN"].includes(operation)) {
    checkColumn(options.column);
    checkNumericColumn(options.column, "Selected column must contain numeric values");
  }

  if (["minimum", "maximum"].includes(operation) && options.valueColumn) {
    checkColumn(options.valueColumn);
  }

  if (operation === "columnInfo") checkColumn(options.column);

  if (operation === "filter") {
    checkColumn(options.column);
    const validOperators = [
      "equals", "notEquals", "greaterThan", "lessThan",
      "greaterThanOrEqual", "lessThanOrEqual"
    ];
    if (!validOperators.includes(options.operator)) {
      throw new Error("Invalid filter operator");
    }
    if (options.value === null || options.value === undefined) {
      throw new Error("A filter value is required");
    }
    if (["greaterThan", "lessThan", "greaterThanOrEqual", "lessThanOrEqual"].includes(options.operator)) {
      checkNumericColumn(options.column, "Numeric comparison requires a numeric column");
      if (!Number.isFinite(Number(options.value))) {
        throw new Error("Comparison value must be numeric");
      }
    }
  }

  if (operation === "group") checkColumn(options.groupColumn);

  if (operation === "groupAggregation") {
    checkColumn(options.groupColumn);
    const aggregations = ["sum", "average", "count", "minimum", "maximum"];
    if (!aggregations.includes(options.aggregation)) {
      throw new Error("Invalid aggregation operation");
    }
    if (options.aggregation !== "count") {
      checkColumn(options.valueColumn);
      checkNumericColumn(options.valueColumn, "Selected aggregation column must be numeric");
    }
  }

  if (operation === "topN") {
    if (!Number.isInteger(options.limit) || options.limit <= 0) {
      throw new Error("Top-N limit must be a positive integer");
    }
    if (options.order && !["asc", "desc"].includes(options.order)) {
      throw new Error("Sorting order must be asc or desc");
    }
  }

  if (operation === "trend") {
    checkColumn(options.dateColumn);
    checkColumn(options.valueColumn);
    checkNumericColumn(options.valueColumn, "Trend value column must be numeric");
  }

  return true;
};

export default validateAnalysis;
