import Dataset from "../models/Dataset.js";
import runGraph from "../graph/graphService.js";
import saveAnalysisHistory from "../services/analysis/historyService.js";
import { getCache, setCache } from "../services/cache/cacheService.js";
import createCacheKey from "../services/cache/cacheKey.js";

export const analyzeDataset = async (req, res) => {
  try {
    const { datasetId, question, clarificationContext = null } = req.body;

    if (!datasetId || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "datasetId and a non-empty question are required"
      });
    }

    const dataset = await Dataset.findOne({ _id: datasetId, user: req.user.id });

    if (!dataset) {
      return res.status(404).json({ success: false, message: "Dataset not found" });
    }

    if (dataset.fileType === "pdf") {
      return res.status(400).json({ success: false, message: "Use Document Q&A for PDF files" });
    }

    const cacheKey = createCacheKey(
      req.user.id,
      datasetId,
      question,
      clarificationContext
    );

    // Clarification turns are cheap and context-dependent; only cache standalone questions.
    if (!clarificationContext) {
      const cachedResult = await getCache(cacheKey);
      if (cachedResult) {
        return res.status(200).json({ ...cachedResult, cached: true });
      }
    }

    const result = await runGraph(
      question.trim(),
      dataset.data,
      dataset.columns,
      clarificationContext
    );

    if (result?.success && !result.clarificationNeeded) {
      await saveAnalysisHistory({
        user: req.user.id,
        dataset: datasetId,
        question: clarificationContext?.originalQuestion || question.trim(),
        operation: result.intent?.operation || "analysis",
        result: result.result
      });

      if (!clarificationContext) await setCache(cacheKey, result, 300);
    }

    return res.status(200).json({ ...result, cached: false });
  } catch (error) {
    console.error("Analysis Controller Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Analysis failed"
    });
  }
};
