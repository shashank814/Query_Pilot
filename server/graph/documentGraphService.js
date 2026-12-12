import documentGraph from "./documentWorkflow.js";

const runDocumentGraph = async (question, datasetId) => {
  const result = await documentGraph.invoke({
    question,
    datasetId
  });

  return result.finalResponse;
};

export default runDocumentGraph;