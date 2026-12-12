import api from "./axios";

const askQuestion = async (datasetId, question, clarificationContext = null) => {
  const response = await api.post("/analysis", {
    datasetId,
    question,
    clarificationContext
  });
  return response.data;
};

const analysisApi = { askQuestion };
export default analysisApi;
