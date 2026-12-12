import getVectorStore from "../../config/vectorStore.js";

const deleteDatasetVectors = async (datasetId) => {
  const vectorStore = getVectorStore();

  await vectorStore.delete({
    filter: {
      datasetId: String(datasetId)
    }
  });

  return true;
};

export default deleteDatasetVectors;