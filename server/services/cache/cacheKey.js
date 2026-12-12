import { createHash } from "node:crypto";

const createCacheKey = (userId, datasetId, question, clarificationContext = null) => {
  const normalizedQuestion = String(question ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
  const context = clarificationContext
    ? JSON.stringify(clarificationContext)
    : "";
  const digest = createHash("sha256")
    .update(`${normalizedQuestion}|${context}`)
    .digest("hex");

  return `querypilot:analysis:${userId}:${datasetId}:${digest}`;
};

export default createCacheKey;
