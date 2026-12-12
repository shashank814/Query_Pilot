import { useState } from "react";
import { Database, FileSpreadsheet, Rows3, Columns3 } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import DatasetUpload from "../../components/dataset/DatasetUpload";

const Datasets = () => {
  const [latestDataset, setLatestDataset] = useState(null);

  const handleUploadSuccess = (dataset) => {
    setLatestDataset(dataset);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Page Heading */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Datasets
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Upload and manage your data files in QueryPilot.
          </p>
        </div>

        {/* Upload Section */}
        <DatasetUpload onUploadSuccess={handleUploadSuccess} />

        {/* Latest Uploaded Dataset */}
        {latestDataset && (
          <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <Database size={22} />
              </div>

              <div>
                <h2 className="font-bold text-gray-900">
                  Latest Uploaded Dataset
                </h2>

                <p className="text-xs text-gray-500">
                  Upload completed successfully
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
              <FileSpreadsheet
                size={24}
                className="shrink-0 text-indigo-600"
              />

              <div className="min-w-0">
                <p className="truncate font-semibold text-gray-800">
                  {latestDataset.fileName}
                </p>

                <p className="text-xs uppercase text-gray-400">
                  {latestDataset.fileType}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-100 p-4">
                <div className="flex items-center gap-2 text-gray-500">
                  <Rows3 size={18} />
                  <span className="text-sm">Total Rows</span>
                </div>

                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {latestDataset.totalRows ?? 0}
                </p>
              </div>

              <div className="rounded-xl border border-gray-100 p-4">
                <div className="flex items-center gap-2 text-gray-500">
                  <Columns3 size={18} />
                  <span className="text-sm">Total Columns</span>
                </div>

                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {latestDataset.totalColumns ?? 0}
                </p>
              </div>
            </div>
          </section>
        )}

      </div>
    </DashboardLayout>
  );
};

export default Datasets;