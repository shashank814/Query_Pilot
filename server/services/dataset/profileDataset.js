
const profileDataset = (data, columns) => {
  const columnProfiles = [];

  for (const column of columns) {
    const values = data.map((row) => row[column]);

    const validValues = values.filter(
      (value) => value !== null && value !== undefined && value !== ""
    );

    const isNumeric =
  validValues.length > 0 &&
  validValues.every(
    (value) =>
      !isNaN(Number(value)) &&
      Number.isFinite(Number(value))
  );

    const columnProfile = {
      name: column,
      dataType: isNumeric ? "number" : "string",
      totalValues: values.length,
      emptyValues: values.length - validValues.length,
      uniqueValues: new Set(validValues.map(String)).size
    };

    // Calculate statistics for numeric columns
    if (isNumeric && validValues.length > 0) {
      const numericValues = validValues.map(Number);

const sum = numericValues.reduce(
  (total, value) => total + value,
  0
);
      columnProfile.sum = sum;
      columnProfile.average = sum / validValues.length;
      columnProfile.minimum = Math.min(...numericValues);
columnProfile.maximum = Math.max(...numericValues);
    }

    columnProfiles.push(columnProfile);
  }

  return {
    totalRows: data.length,
    totalColumns: columns.length,
    columns: columnProfiles
  };
};

export default profileDataset;
