import analyzeIntent from "../../ai/intentService.js";
import analysisService from "./analysisService.js";

const aiAnalysisService = async (data, columns, question) => {
  try {
    // Understand the user's question
    const intent = await analyzeIntent(question, columns);

    // Check whether clarification is needed
    if (intent.clarificationNeeded) {
      return {
        success: false,
        clarificationNeeded: true,
        message: intent.clarificationQuestion
      };
    }

    // Perform deterministic analysis
    const result = analysisService(
      data,
      columns,
      intent.operation,
      intent
    );

    return {
      ...result,
      question,
      intent
    };

  } catch (error) {
    console.error("AI Analysis Error:", error.message);

    return {
      success: false,
      message: error.message || "Unable to analyze your question."
    };
  }
};

export default aiAnalysisService;