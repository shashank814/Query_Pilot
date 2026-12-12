import api from "./axios";

const uploadDataset = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/datasets/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });

  return response.data;
};

const getAllDatasets = async () => {
  const response = await api.get("/datasets");
  return response.data;
};

const getDatasetById = async (datasetId) => {
  const response = await api.get(`/datasets/${datasetId}`);
  return response.data;
};

const deleteDataset = async (datasetId) => {
  const response = await api.delete(`/datasets/${datasetId}`);
  return response.data;
};

const datasetApi = {
  uploadDataset,
  getAllDatasets,
  getDatasetById,
  deleteDataset
};

export default datasetApi;