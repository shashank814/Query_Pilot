import llm from "../../ai/llm.js";
import retrieveDocuments from "./retrievalService.js";

const documentQAService = async (question, datasetId) => {
  const documents = await retrieveDocuments(question, datasetId);

  if (documents.length === 0) {
    return {
      success: false,
      message: "No relevant information found in this document."
    };
  }

  const context = documents
    .map((document) => document.content)
    .join("\n\n");

  const prompt = `
You are QueryPilot, an AI document assistant.

Answer the user's question using only the provided document context.

Rules:
1. Do not invent information.
2. If the answer is not present in the context, say so.
3. Give a clear and beginner-friendly answer.

Document Context:
${context}

User Question:
${question}

Answer:
`;

  const response = await llm.invoke(prompt);

  return {
    success: true,
    question,
    answer: response.content,
    sources: documents
  };
};

export default documentQAService;