import api from "./axios";

const askDocumentQuestion = async (datasetId, question) => {
  const response = await api.post("/vector/ask", {
    datasetId,
    question
  });

  return response.data;
};

const vectorApi = {
  askDocumentQuestion
};

export default vectorApi;