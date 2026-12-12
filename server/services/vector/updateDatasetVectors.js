
import deleteDatasetVectors from "./deleteDatasetVectors.js";
import storeDatasetVectors from "./datasetVectorService.js";
import { deleteDatasetCache } from "../cache/cacheService.js";

const updateDatasetVectors = async (dataset) => {
  // Remove old vector documents
  await deleteDatasetVectors(dataset._id);

  // Remove cached analysis results
  await deleteDatasetCache(dataset._id);

  // Store updated vector documents
  const result = await storeDatasetVectors(dataset);

  return result;
};

export default updateDatasetVectors;
