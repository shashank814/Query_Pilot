import graph from "./workflow.js";

const runGraph = async (question, data, columns, clarificationContext = null) => {
  const result = await graph.invoke({
    question,
    data,
    columns,
    clarificationContext
  });

  return result.finalResponse;
};

export default runGraph;
