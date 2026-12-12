const isEmptyRow = (row) =>
  !Array.isArray(row) ||
  row.every((cell) => cell === null || cell === undefined || String(cell).trim() === "");

const createUniqueHeaders = (headerRow, columnCount) => {
  const usedNames = new Set();
  const columns = [];

  for (let index = 0; index < columnCount; index += 1) {
    const rawHeader = headerRow[index];
    let baseName = String(rawHeader ?? "")
      .replace(/^\uFEFF/, "")
      .trim();

    if (!baseName) {
      baseName = `Column_${index + 1}`;
    }

    let columnName = baseName;
    let suffix = 2;

    while (usedNames.has(columnName.toLowerCase())) {
      columnName = `${baseName}_${suffix}`;
      suffix += 1;
    }

    usedNames.add(columnName.toLowerCase());
    columns.push(columnName);
  }

  return columns;
};

const rowsToRecords = (rows, fileType) => {
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error(`${fileType} file contains no readable rows`);
  }

  const headerIndex = rows.findIndex((row) => !isEmptyRow(row));

  if (headerIndex === -1) {
    throw new Error(`${fileType} file does not contain a header row`);
  }

  const headerRow = rows[headerIndex];
  const remainingRows = rows.slice(headerIndex + 1).filter((row) => !isEmptyRow(row));
  const columnCount = remainingRows.reduce(
    (maximum, row) => Math.max(maximum, row.length),
    headerRow.length
  );

  if (columnCount === 0) {
    throw new Error(`${fileType} file does not contain columns`);
  }

  const columns = createUniqueHeaders(headerRow, columnCount);

  const data = remainingRows.map((row) => {
    const record = {};

    columns.forEach((column, index) => {
      const value = row[index];
      record[column] = value === undefined ? null : value;
    });

    return record;
  });

  if (data.length === 0) {
    throw new Error(`${fileType} file contains headers but no data rows`);
  }

  return {
    data,
    columns,
    totalRows: data.length,
    totalColumns: columns.length
  };
};

export default rowsToRecords;
