import prepareDatasetText from "./prepareDatasetText.js";
import storeDocuments from "./vectorService.js";

const storeDatasetVectors = async (dataset) => {
  const text = prepareDatasetText(dataset);

  if (!text.trim()) {
    return {
      success: false,
      message: "No text available for vector storage"
    };
  }

  const result = await storeDocuments(text, {
    datasetId: String(dataset._id),
    userId: String(dataset.user),
    fileName: dataset.fileName
  });

  return result;
};

export default storeDatasetVectors;