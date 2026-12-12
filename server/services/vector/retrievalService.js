// import getVectorStore from "../../config/vectorStore.js";

// const retrieveDocuments = async (question, datasetId) => {
//   const vectorStore = getVectorStore();

//   const documents = await vectorStore.similaritySearch(
//     question,
//     4,
//     {
//       preFilter: {
//         datasetId: String(datasetId)
//       }
//     }
//   );

//   return documents.map((document) => ({
//     content: document.pageContent,
//     metadata: document.metadata
//   }));
// };

// export default retrieveDocuments;





import getVectorStore from "../../config/vectorStore.js";

const retrieveDocuments = async (question, datasetId) => {
  const vectorStore = getVectorStore();

  const documents = await vectorStore.similaritySearch(
    question,
    4,
    {
      preFilter: {
        datasetId: String(datasetId)
      }
    }
  );

  return documents.map((document) => ({
    content: document.pageContent,
    metadata: document.metadata
  }));
};

export default retrieveDocuments;