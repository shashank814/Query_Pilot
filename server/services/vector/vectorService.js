import { Document } from "@langchain/core/documents";

import getVectorStore from "../../config/vectorStore.js";
import textSplitter from "./textSplitter.js";

const storeDocuments = async (text, metadata = {}) => {
  const chunks = await textSplitter.splitText(text);

  const documents = chunks.map((chunk, index) => {
    return new Document({
      pageContent: chunk,
      metadata: {
        ...metadata,
        chunkIndex: index
      }
    });
  });

  const vectorStore = getVectorStore();

  await vectorStore.addDocuments(documents);

  return {
    success: true,
    totalChunks: documents.length
  };
};

export default storeDocuments;