import AnalysisHistory from "../../models/AnalysisHistory.js";

const saveAnalysisHistory = async ({
  user,
  dataset,
  question,
  operation,
  result
}) => {
  const history = await AnalysisHistory.create({
    user,
    dataset,
    question,
    operation,
    result
  });

  return history;
};

export default saveAnalysisHistory;