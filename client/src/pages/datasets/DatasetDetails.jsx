import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Database,
  Rows3,
  Columns3,
  LoaderCircle,
  FileText
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import datasetApi from "../../api/datasetApi";

const DatasetDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [dataset, setDataset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDataset = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await datasetApi.getDatasetById(id);

        setDataset(response.dataset || response);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load dataset."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDataset();
  }, [id]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-64 items-center justify-center gap-3">
          <LoaderCircle size={26} className="animate-spin text-indigo-600" />
          <p className="text-sm text-gray-500">Loading dataset...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !dataset) {
    return (
      <DashboardLayout>
        <div className="rounded-xl bg-red-50 p-5 text-red-600">
          {error || "Dataset not found."}

          <button
            onClick={() => navigate("/datasets")}
            className="mt-4 block font-semibold underline"
          >
            Back to datasets
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const columns = dataset.columns || [];
  const records = dataset.data || [];
  const profile = dataset.profile || {};

  const isPdf = dataset.fileType === "pdf";

  const formatValue = (value) => {
    if (value === null || value === undefined) return "-";

    if (typeof value === "object") {
      return JSON.stringify(value);
    }

    return String(value);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div>
          <button
            onClick={() => navigate("/datasets")}
            className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-600"
          >
            <ArrowLeft size={18} />
            Back to datasets
          </button>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <Database size={25} />
              </div>

              <div className="min-w-0">
                <h1 className="truncate text-xl font-bold text-gray-900 sm:text-2xl">
                  {dataset.fileName}
                </h1>

                <p className="mt-1 text-xs uppercase text-gray-400">
                  {dataset.fileType} dataset
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dataset Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <Rows3 className="text-indigo-600" size={22} />
              <span className="text-sm text-gray-500">Total Rows</span>
            </div>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {dataset.totalRows ?? 0}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <Columns3 className="text-indigo-600" size={22} />
              <span className="text-sm text-gray-500">Total Columns</span>
            </div>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {dataset.totalColumns ?? 0}
            </p>
          </div>
        </div>

        {/* Columns / Profile */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold text-gray-900">
            Dataset Profile
          </h2>

          {columns.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {columns.map((column, index) => (
                <span
                  key={index}
                  className="rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700"
                >
                  {typeof column === "string" ? column : column.name}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-gray-500">
              {isPdf
                ? "This PDF does not have a tabular column structure."
                : "No column information available."}
            </p>
          )}

          {Object.keys(profile).length > 0 && (
            <div className="mt-5 border-t border-gray-100 pt-4">
              <p className="mb-3 text-sm font-semibold text-gray-700">
                Additional Profile Information
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {Object.entries(profile).map(([key, value]) => (
                  <div key={key} className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs capitalize text-gray-500">
                      {key.replace(/([A-Z])/g, " $1")}
                    </p>

                    <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                      {typeof value === "object"
                        ? JSON.stringify(value)
                        : String(value)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Data Preview */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <FileText size={21} className="text-indigo-600" />

              <h2 className="text-lg font-bold text-gray-900">
                Data Preview
              </h2>
            </div>

            <p className="text-xs text-gray-400">
              Showing up to 10 records
            </p>
          </div>

          {records.length > 0 && columns.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full min-w-max text-left text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    {columns.map((column, index) => (
                      <th
                        key={index}
                        className="whitespace-nowrap px-4 py-3 font-semibold text-gray-700"
                      >
                        {typeof column === "string" ? column : column.name}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {records.slice(0, 10).map((record, rowIndex) => (
                    <tr key={rowIndex} className="hover:bg-gray-50">
                      {columns.map((column, columnIndex) => {
                        const columnName =
                          typeof column === "string" ? column : column.name;

                        return (
                          <td
                            key={columnIndex}
                            className="whitespace-nowrap px-4 py-3 text-gray-600"
                          >
                            {formatValue(record[columnName])}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : dataset.extractedText ? (
            <div className="max-h-96 overflow-y-auto whitespace-pre-wrap rounded-xl bg-gray-50 p-4 text-sm leading-6 text-gray-700">
              {dataset.extractedText.slice(0, 5000)}
            </div>
          ) : (
            <p className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-500">
              No preview data available.
            </p>
          )}
        </section>

      </div>
    </DashboardLayout>
  );
};

export default DatasetDetails;