import mongoose from "mongoose";
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";

import embeddings from "./embeddings.js";

const getVectorStore = () => {
  if (!mongoose.connection.db) {
    throw new Error("MongoDB is not connected");
  }

  const collection = mongoose.connection.db.collection(
    "querypilot_vectors"
  );

  return new MongoDBAtlasVectorSearch(embeddings, {
    collection,
    indexName: "querypilot_vector_index",
    textKey: "text",
    embeddingKey: "embedding"
  });
};

export default getVectorStore;