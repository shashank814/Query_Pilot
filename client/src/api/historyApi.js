import api from "./axios";

const getAllHistory = async () => {
  const response = await api.get("/history");
  return response.data;
};

const deleteHistory = async (historyId) => {
  const response = await api.delete(`/history/${historyId}`);
  return response.data;
};

const clearHistory = async () => {
  const response = await api.delete("/history/clear");
  return response.data;
};

const historyApi = {
  getAllHistory,
  deleteHistory,
  clearHistory
};

export default historyApi;