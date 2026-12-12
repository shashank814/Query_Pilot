
const responseNode = async (state) => {
  let analysisResult = state.analysisResult;

  if (!analysisResult) {
    throw new Error("Analysis result is missing from graph state.");
  }

  // Support JSON string results as well as objects.
  if (typeof analysisResult === "string") {
    try {
      analysisResult = JSON.parse(analysisResult);
    } catch {
      analysisResult = {
        success: true,
        summary: analysisResult
      };
    }
  }

  return {
    analysisResult,
    toolResult: analysisResult,

    finalResponse: {
      success: analysisResult.success ?? true,
      question: state.question,
      intent: state.intent,
      result: analysisResult,
      summary: analysisResult.summary || analysisResult.message || ""
    }
  };
};

export default responseNode;
