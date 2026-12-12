import { VoyageEmbeddings } from "@langchain/mongodb";
import env from "./env.js";

const embeddings = new VoyageEmbeddings({
  apiKey: env.VOYAGE_API_KEY,
  model: "voyage-4"
});

export default embeddings;