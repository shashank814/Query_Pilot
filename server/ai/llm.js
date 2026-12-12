import { ChatGroq } from "@langchain/groq";
import env from "../config/env.js";

const llm = new ChatGroq({
  apiKey: env.GROQ_API_KEY,
  model: "openai/gpt-oss-120b",
  temperature: 0,
});

export default llm;