import { useState } from "react";
import { Upload, FileSpreadsheet, X, LoaderCircle } from "lucide-react";
import datasetApi from "../../api/datasetApi";

const DatasetUpload = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    setError("");
    setSuccess("");

    if (!selectedFile) return;

    const allowedExtensions = ["csv", "xlsx", "pdf"];
    const extension = selectedFile.name.split(".").pop().toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      setFile(null);
      setError("Please select a CSV, XLSX, or PDF file.");
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await datasetApi.uploadDataset(file);

      setSuccess(response.message || "Dataset uploaded successfully.");

      if (onUploadSuccess) {
        onUploadSuccess(response.dataset);
      }

      setFile(null);

      // Reset the file input
      document.getElementById("dataset-file").value = "";
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to upload dataset."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-900">
          Upload Dataset
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Select a CSV, Excel, or PDF file to get started.
        </p>
      </div>

      <label
        htmlFor="dataset-file"
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-4 py-10 text-center transition hover:border-indigo-400 hover:bg-indigo-50/40 sm:py-14"
      >
        <div className="mb-4 rounded-full bg-indigo-100 p-4 text-indigo-600">
          <Upload size={28} />
        </div>

        <p className="text-sm font-semibold text-gray-700">
          Click to select a file
        </p>

        <p className="mt-2 text-xs text-gray-400">
          Supported formats: CSV, XLSX, PDF
        </p>

        <input
          id="dataset-file"
          type="file"
          accept=".csv,.xlsx,.pdf"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      {file && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-3">
          <div className="flex min-w-0 items-center gap-3">
            <FileSpreadsheet
              size={22}
              className="shrink-0 text-indigo-600"
            />

            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-gray-800">
                {file.name}
              </p>

              <p className="text-xs text-gray-400">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setFile(null);
              document.getElementById("dataset-file").value = "";
            }}
            className="shrink-0 rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-red-500"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {success && (
        <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {success}
        </p>
      )}

      <button
        type="button"
        onClick={handleUpload}
        disabled={!file || loading}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {loading ? (
          <>
            <LoaderCircle size={18} className="animate-spin" />
            Uploading...
          </>
        ) : (
          <>
            <Upload size={18} />
            Upload Dataset
          </>
        )}
      </button>
    </div>
  );
};

export default DatasetUpload;