import analyzeIntent from "../../ai/intentService.js";

const intentNode = async (state) => {
  const intent = await analyzeIntent(
    state.question,
    state.columns,
    state.clarificationContext
  );

  return { intent };
};

export default intentNode;
