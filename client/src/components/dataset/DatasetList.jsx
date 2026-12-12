import { useEffect, useState } from "react";
import { Database, LoaderCircle } from "lucide-react";
import datasetApi from "../../api/datasetApi";
import DatasetCard from "./DatasetCard";

const DatasetList = ({ refreshKey }) => {
  const [datasets, setDatasets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDatasets = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await datasetApi.getAllDatasets();

      setDatasets(
        Array.isArray(response.datasets) ? response.datasets : []
      );
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load datasets."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (datasetId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this dataset?"
    );

    if (!confirmed) return;

    try {
      await datasetApi.deleteDataset(datasetId);

      setDatasets((previousDatasets) =>
        previousDatasets.filter(
          (dataset) => (dataset._id || dataset.id) !== datasetId
        )
      );
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to delete dataset."
      );
    }
  };

  useEffect(() => {
    fetchDatasets();
  }, [refreshKey]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoaderCircle className="animate-spin text-indigo-600" size={28} />
        <span className="ml-3 text-sm text-gray-500">
          Loading datasets...
        </span>
      </div>
    );
  }

  return (
    <section>
      <div className="mb-5 flex items-center gap-2">
        <Database size={21} className="text-indigo-600" />

        <h2 className="text-xl font-bold text-gray-900">
          Your Datasets
        </h2>

        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
          {datasets.length}
        </span>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {datasets.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
          <Database size={36} className="mx-auto text-gray-300" />

          <h3 className="mt-4 font-semibold text-gray-800">
            No datasets found
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Upload your first dataset to get started.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {datasets.map((dataset) => (
            <DatasetCard
              key={dataset._id || dataset.id}
              dataset={dataset}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default DatasetList;