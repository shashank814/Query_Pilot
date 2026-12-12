import { useState } from "react";
import { Clock, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import AnalysisResult from "./AnalysisResult";

const HistoryItem = ({ item, onDelete }) => {
  const [expanded, setExpanded] = useState(false);

  const historyId = item._id || item.id;
  const result = item.result;

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString();
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="break-words font-semibold text-gray-900">
            {item.question || "Previous analysis"}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Clock size={14} />
              {formatDate(item.createdAt)}
            </span>

            {item.operation && (
              <span className="rounded-full bg-indigo-50 px-2 py-1 text-indigo-600">
                {item.operation}
              </span>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setExpanded((previous) => !previous)}
            className="flex items-center gap-1 rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-100"
          >
            {expanded ? "Hide" : "View"}
            {expanded ? (
              <ChevronUp size={16} />
            ) : (
              <ChevronDown size={16} />
            )}
          </button>

          <button
            type="button"
            onClick={() => onDelete(historyId)}
            title="Delete history"
            className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="mt-5 border-t border-gray-100 pt-5">
          {result ? (
            <AnalysisResult result={result} />
          ) : (
            <p className="text-sm text-gray-500">
              No saved result is available for this analysis.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default HistoryItem;