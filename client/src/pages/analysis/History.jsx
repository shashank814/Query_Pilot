import { useEffect, useState } from "react";
import {
  History as HistoryIcon,
  LoaderCircle,
  Trash2
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import HistoryItem from "../../components/chat/HistoryItem";
import historyApi from "../../api/historyApi";

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await historyApi.getAllHistory();

      const records =
        response.history ||
        response.records ||
        response.data ||
        [];

      setHistory(Array.isArray(records) ? records : []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to load analysis history."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (historyId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this history record?"
    );

    if (!confirmed) return;

    try {
      await historyApi.deleteHistory(historyId);

      setHistory((previous) =>
        previous.filter(
          (item) => (item._id || item.id) !== historyId
        )
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to delete history."
      );
    }
  };

  const handleClearHistory = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to clear all your analysis history?"
    );

    if (!confirmed) return;

    try {
      await historyApi.clearHistory();
      setHistory([]);
      setError("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to clear history."
      );
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold text-gray-900">
              <HistoryIcon className="text-indigo-600" size={25} />
              Analysis History
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Revisit your previous questions and analysis results.
            </p>
          </div>

          {history.length > 0 && (
            <button
              type="button"
              onClick={handleClearHistory}
              className="flex w-fit items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              <Trash2 size={17} />
              Clear History
            </button>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex items-center justify-center gap-3 py-16">
            <LoaderCircle
              size={25}
              className="animate-spin text-indigo-600"
            />
            <span className="text-sm text-gray-500">
              Loading your history...
            </span>
          </div>
        ) : history.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-14 text-center">
            <HistoryIcon
              size={38}
              className="mx-auto text-gray-300"
            />

            <h2 className="mt-4 font-semibold text-gray-800">
              No analysis history yet
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Your previous questions and results will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <HistoryItem
                key={item._id || item.id}
                item={item}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

      </div>
    </DashboardLayout>
  );
};

export default History;