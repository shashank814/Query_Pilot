import { useEffect, useState } from "react";
import { FileText, MessageSquare, LoaderCircle } from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import DocumentQAChat from "../../components/chat/DocumentQAChat";
import datasetApi from "../../api/datasetApi";

const DocumentQA = () => {
  const [datasets, setDatasets] = useState([]);
  const [selectedDatasetId, setSelectedDatasetId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPDFs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await datasetApi.getAllDatasets();

      const allDatasets =
        response.datasets ||
        response.data ||
        [];

      const pdfDatasets = allDatasets.filter(
        (dataset) => dataset.fileType?.toLowerCase() === "pdf"
      );

      setDatasets(pdfDatasets);

      if (pdfDatasets.length > 0) {
        setSelectedDatasetId(
          pdfDatasets[0]._id || pdfDatasets[0].id
        );
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to load your PDF documents."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPDFs();
  }, []);

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3">
              <MessageSquare size={24} className="text-indigo-600" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Document Q&A
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Ask questions and get answers from your PDF documents.
              </p>
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center py-16">
            <LoaderCircle
              size={28}
              className="animate-spin text-indigo-600"
            />
          </div>
        ) : error ? (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        ) : datasets.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-14 text-center">
            <FileText
              size={40}
              className="mx-auto text-gray-300"
            />

            <h2 className="mt-4 font-semibold text-gray-800">
              No PDF documents found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Upload a PDF from the Datasets page to start asking questions.
            </p>
          </div>
        ) : (
          <>
            {/* PDF Selection */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
              <label
                htmlFor="document"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Select a PDF document
              </label>

              <select
                id="document"
                value={selectedDatasetId}
                onChange={(event) =>
                  setSelectedDatasetId(event.target.value)
                }
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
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
            </div>

            {/* Chat */}
            {selectedDatasetId && (
              <DocumentQAChat
                key={selectedDatasetId}
                datasetId={selectedDatasetId}
              />
            )}
          </>
        )}

      </div>
    </DashboardLayout>
  );
};

export default DocumentQA;