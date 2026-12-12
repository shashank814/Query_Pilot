import AnalysisHistory from "../../models/AnalysisHistory.js";

const clearHistoryService = async (userId) => {
  const result = await AnalysisHistory.deleteMany({
    user: userId
  });

  return result.deletedCount;
};

export default clearHistoryService;