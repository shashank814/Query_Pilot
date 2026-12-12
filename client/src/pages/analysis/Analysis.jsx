import { useEffect, useState } from "react";
import { Database, LoaderCircle, MessageSquare } from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import AnalysisChat from "../../components/chat/AnalysisChat";
import datasetApi from "../../api/datasetApi";

const Analysis = () => {
  const [datasets, setDatasets] = useState([]);
  const [selectedDatasetId, setSelectedDatasetId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDatasets = async () => {
      try {
        const response = await datasetApi.getAllDatasets();

        const allDatasets = Array.isArray(response.datasets)
          ? response.datasets
          : [];
        const datasetList = allDatasets.filter(
          (dataset) => dataset.fileType !== "pdf"
        );

        setDatasets(datasetList);

        if (datasetList.length > 0) {
          setSelectedDatasetId(datasetList[0]._id || datasetList[0].id);
        }
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Failed to load your datasets."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDatasets();
  }, []);

  const selectedDataset = datasets.find(
    (dataset) =>
      (dataset._id || dataset.id) === selectedDatasetId
  );

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Heading */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Data Analysis
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Ask questions and get insights from your datasets.
          </p>
        </div>

        {/* Dataset Selector */}
        <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
          <label
            htmlFor="dataset-select"
            className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700"
          >
            <Database size={18} className="text-indigo-600" />
            Select Dataset
          </label>

          {loading ? (
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <LoaderCircle size={18} className="animate-spin" />
              Loading datasets...
            </div>
          ) : error ? (
            <p className="text-sm text-red-600">{error}</p>
          ) : datasets.length === 0 ? (
            <div className="rounded-xl bg-gray-50 p-4">
              <p className="text-sm text-gray-600">
                You haven't uploaded any CSV or Excel datasets yet. PDF files are available in Document Q&A.
              </p>
            </div>
          ) : (
            <select
              id="dataset-select"
              value={selectedDatasetId}
              onChange={(event) =>
                setSelectedDatasetId(event.target.value)
              }
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:max-w-md"
            >
              {datasets.map((dataset) => (
                <option
                  key={dataset._id || dataset.id}
                  value={dataset._id || dataset.id}
                >
                  {dataset.fileName}
                </option>
              ))}
            </select>
          )}

          {selectedDataset && (
            <p className="mt-3 text-xs text-gray-400">
              Selected: {selectedDataset.fileName}
            </p>
          )}
        </section>

        {/* Chat */}
        {selectedDatasetId && !loading && !error ? (
          <AnalysisChat
            key={selectedDatasetId}
            datasetId={selectedDatasetId}
          />
        ) : (
          !loading &&
          !error &&
          datasets.length === 0 && (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
              <MessageSquare
                size={36}
                className="mx-auto text-gray-300"
              />

              <p className="mt-4 font-semibold text-gray-800">
                Upload a dataset to start analyzing
              </p>
            </div>
          )
        )}

      </div>
    </DashboardLayout>
  );
};

export default Analysis;