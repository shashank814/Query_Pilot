import retrieveDocuments from "../../services/vector/retrievalService.js";

const retrievalNode = async (state) => {
  const documents = await retrieveDocuments(
    state.question,
    state.datasetId
  );

  const context = documents
    .map((document) => document.content)
    .join("\n\n");

  return {
    retrievedDocuments: documents,
    context
  };
};

export default retrievalNode;