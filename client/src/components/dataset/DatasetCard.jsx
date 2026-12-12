import {
  FileSpreadsheet,
  FileText,
  Trash2,
  Rows3,
  Columns3,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router";

const DatasetCard = ({ dataset, onDelete }) => {
  const isPdf = dataset.fileType === "pdf";
  const FileIcon = isPdf ? FileText : FileSpreadsheet;
  const datasetId = dataset._id || dataset.id;

  const formatDate = (date) => {
    if (!date) return "Date unavailable";
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:shadow-md sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="shrink-0 rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <FileIcon size={24} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-semibold text-gray-900">
              {dataset.fileName}
            </h3>

            <p className="mt-1 text-xs uppercase text-gray-400">
              {dataset.fileType}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onDelete(datasetId)}
          className="shrink-0 rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
          title="Delete dataset"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-gray-50 p-3">
          <div className="flex items-center gap-2 text-gray-500">
            <Rows3 size={16} />
            <span className="text-xs">Rows</span>
          </div>

          <p className="mt-2 text-lg font-bold text-gray-900">
            {dataset.totalRows ?? 0}
          </p>
        </div>

        <div className="rounded-xl bg-gray-50 p-3">
          <div className="flex items-center gap-2 text-gray-500">
            <Columns3 size={16} />
            <span className="text-xs">Columns</span>
          </div>

          <p className="mt-2 text-lg font-bold text-gray-900">
            {dataset.totalColumns ?? 0}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
        <p className="text-xs text-gray-400">
          {formatDate(dataset.createdAt)}
        </p>

        <Link
          to={`/datasets/${datasetId}`}
          className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          View details
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};

export default DatasetCard;