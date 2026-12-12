import AnalysisHistory from "../../models/AnalysisHistory.js";

const deleteHistoryService = async (id, userId) => {
  const history = await AnalysisHistory.findOneAndDelete({
    _id: id,
    user: userId
  });

  return history;
};

export default deleteHistoryService;