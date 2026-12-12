import analysisService from "../../services/analysis/analysisService.js";

const analysisNode = async (state) => {
  const result = analysisService(
    state.data,
    state.columns,
    state.intent.operation,
    state.intent
  );

  return {
    analysisResult: result
  };
};

export default analysisNode;