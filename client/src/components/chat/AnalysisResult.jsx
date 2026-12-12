import AnalysisChart from "../charts/AnalysisChart";

const AnalysisResult = ({ result }) => {
  if (!result || typeof result !== "object") {
    return (
      <p className="whitespace-pre-wrap text-sm leading-6 text-gray-800">
        {String(result ?? "No result available.")}
      </p>
    );
  }

  const summary = result.summary || result.answer || result.message;

  const table = result.table;
  const chart = result.chart;

  const hasTable =
    table &&
    Array.isArray(table.columns) &&
    Array.isArray(table.rows);

  const rawValue = result.result;
  const displayValue = rawValue && typeof rawValue === "object" && !Array.isArray(rawValue) && "value" in rawValue
    ? rawValue.value
    : (table && typeof rawValue === "object" ? undefined : rawValue);

  return (
    <div className="space-y-3">
      {summary && (
        <p className="whitespace-pre-wrap text-sm leading-6 text-gray-800">
          {summary}
        </p>
      )}

      {displayValue !== undefined && displayValue !== null && (
        <div className="rounded-xl bg-indigo-50 p-4">
          <p className="text-xs font-medium text-indigo-600">
            Calculated Result
          </p>

          <p className="mt-1 break-words text-xl font-bold text-indigo-900">
            {typeof displayValue === "object"
              ? JSON.stringify(displayValue)
              : String(displayValue)}
          </p>
        </div>
      )}

      {hasTable && (
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-max text-left text-sm">
            <thead className="bg-gray-50">
              <tr>
                {table.columns.map((column, index) => (
                  <th
                    key={index}
                    className="whitespace-nowrap px-4 py-3 font-semibold text-gray-700"
                  >
                    {typeof column === "string"
                      ? column
                      : column.name}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {table.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {table.columns.map((column, columnIndex) => {
                    const columnName =
                      typeof column === "string"
                        ? column
                        : column.name;

                    const value = Array.isArray(row)
                      ? row[columnIndex]
                      : row[columnName];

                    return (
                      <td
                        key={columnIndex}
                        className="whitespace-nowrap px-4 py-3 text-gray-600"
                      >
                        {value === null || value === undefined
                          ? "-"
                          : String(value)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {chart && <AnalysisChart chart={chart} />}

      {!summary &&
        displayValue === undefined &&
        !hasTable &&
        !chart && (
          <p className="whitespace-pre-wrap break-words text-sm text-gray-700">
            {JSON.stringify(result, null, 2)}
          </p>
        )}
    </div>
  );
};

export default AnalysisResult;