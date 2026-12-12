import llm from "../../ai/llm.js";

const documentAnswerNode = async (state) => {
  if (!Array.isArray(state.retrievedDocuments) || state.retrievedDocuments.length === 0 || !state.context?.trim()) {
    return {
      finalResponse: {
        success: true,
        question: state.question,
        answer: "I couldn't find relevant information for that question in this document.",
        sources: []
      }
    };
  }

  const prompt = `
You are QueryPilot, an AI document assistant.
Answer using only the retrieved document context.

Rules:
1. Do not invent information or use outside knowledge.
2. If the answer is not present in the context, say that the document does not provide it.
3. Clearly distinguish direct facts from reasonable summaries.
4. Keep the answer focused on the user's question.

Document Context:
${state.context}

User Question:
${state.question}
`;

  const response = await llm.invoke(prompt);

  return {
    finalResponse: {
      success: true,
      question: state.question,
      answer: response.content,
      sources: state.retrievedDocuments
    }
  };
};

export default documentAnswerNode;
