import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import DatasetUpload from "../../components/dataset/DatasetUpload";
import DatasetList from "../../components/dataset/DatasetList";

const Datasets = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUploadSuccess = () => {
    setRefreshKey((previous) => previous + 1);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Page Heading */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Datasets
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Upload, view, and manage your datasets.
          </p>
        </div>

        {/* Upload Section */}
        <DatasetUpload onUploadSuccess={handleUploadSuccess} />

        {/* Dataset List */}
        <DatasetList refreshKey={refreshKey} />

      </div>
    </DashboardLayout>
  );
};

export default Datasets;