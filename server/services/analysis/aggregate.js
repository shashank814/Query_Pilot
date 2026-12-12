
const getNumericValues = (data, column) => {
  return data
    .map((row) => row[column])
    .filter(
      (value) =>
        value !== null &&
        value !== undefined &&
        value !== "" &&
        Number.isFinite(Number(value))
    )
    .map(Number);
};

// Calculate sum
export const calculateSum = (data, column) => {
  const values = getNumericValues(data, column);

  return values.reduce((total, value) => total + value, 0);
};

// Calculate average
export const calculateAverage = (data, column) => {
  const values = getNumericValues(data, column);

  if (values.length === 0) {
    return 0;
  }

  const sum = values.reduce((total, value) => total + value, 0);

  return sum / values.length;
};

// Find minimum value
export const calculateMinimum = (data, column) => {
  const values = getNumericValues(data, column);

  if (values.length === 0) {
    return null;
  }

  return Math.min(...values);
};

// Find maximum value
export const calculateMaximum = (data, column) => {
  const values = getNumericValues(data, column);

  if (values.length === 0) {
    return null;
  }

  return Math.max(...values);
};

export default getNumericValues;


// Count total records
export const calculateCount = (data) => {
  return data.length;
};


export const filterRecords = (data, column, operator, value) => {
  return data.filter((row) => {
    const rowValue = row[column];

    switch (operator) {
      case "equals":
        return String(rowValue).toLowerCase() === String(value).toLowerCase();

      case "notEquals":
        return String(rowValue).toLowerCase() !== String(value).toLowerCase();

      case "greaterThan":
        return Number(rowValue) > Number(value);

      case "lessThan":
        return Number(rowValue) < Number(value);

      case "greaterThanOrEqual":
        return Number(rowValue) >= Number(value);

      case "lessThanOrEqual":
        return Number(rowValue) <= Number(value);

      default:
        throw new Error("Unsupported filter operator");
    }
  });
};



export const groupBy = (data, column) => {
  const groups = Object.create(null);

  data.forEach((row) => {
    const key = row[column] ?? "Unknown";

    if (!groups[key]) {
      groups[key] = [];
    }

    groups[key].push(row);
  });

  return groups;
};




export const calculateGroupAggregation = (
  data,
  groupColumn,
  valueColumn,
  operation
) => {
  const groups = groupBy(data, groupColumn);

  const results = [];

  for (const groupName in groups) {
    const rows = groups[groupName];

    let result;

    switch (operation) {
      case "sum":
        result = calculateSum(rows, valueColumn);
        break;

      case "average":
        result = calculateAverage(rows, valueColumn);
        break;

      case "count":
        result = calculateCount(rows);
        break;

      case "minimum":
        result = calculateMinimum(rows, valueColumn);
        break;

      case "maximum":
        result = calculateMaximum(rows, valueColumn);
        break;

      default:
        throw new Error("Unsupported aggregation operation");
    }

    results.push({
      group: groupName,
      result
    });
  }

  return results;
};




export const getTopN = (data, column, limit, order = "desc") => {
  if (!Number.isInteger(limit) || limit <= 0) {
    throw new Error("Limit must be a positive integer");
  }

  if (order !== "asc" && order !== "desc") {
    throw new Error("Order must be asc or desc");
  }

  const sortedData = [...data].sort((a, b) => {
    const valueA = Number(a[column]);
    const valueB = Number(b[column]);

    if (!Number.isFinite(valueA) || !Number.isFinite(valueB)) {
      throw new Error("Top-N requires numeric values");
    }

    return order === "desc"
      ? valueB - valueA
      : valueA - valueB;
  });

  return sortedData.slice(0, limit);
};




export const calculateTrend = (data, dateColumn, valueColumn) => {
  const trends = {};

  data.forEach((row) => {
    const date = row[dateColumn];
    const value = Number(row[valueColumn]);

    if (
      date === null ||
      date === undefined ||
      date === "" ||
      !Number.isFinite(value)
    ) {
      return;
    }

    if (!trends[date]) {
      trends[date] = 0;
    }

    trends[date] += value;
  });

  return Object.entries(trends)
    .map(([date, total]) => ({
      date,
      total
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
};
