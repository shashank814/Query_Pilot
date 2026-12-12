import Dataset from "../models/Dataset.js";
import retrieveDocuments from "../services/vector/retrievalService.js";
import runDocumentGraph from "../graph/documentGraphService.js";

const validateQuestion = (question) => typeof question === "string" && question.trim().length > 0;

export const searchDataset = async (req, res) => {
  try {
    const { datasetId, question } = req.body;
    if (!datasetId || !validateQuestion(question)) {
      return res.status(400).json({ success: false, message: "datasetId and question are required" });
    }

    const dataset = await Dataset.findOne({ _id: datasetId, user: req.user.id, fileType: "pdf" });
    if (!dataset) return res.status(404).json({ success: false, message: "PDF dataset not found" });

    const results = await retrieveDocuments(question.trim(), String(dataset._id));
    return res.status(200).json({ success: true, totalResults: results.length, results });
  } catch (error) {
    console.error("Vector Search Error:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to search document" });
  }
};

export const askDatasetQuestion = async (req, res) => {
  try {
    const { datasetId, question } = req.body;
    if (!datasetId || !validateQuestion(question)) {
      return res.status(400).json({ success: false, message: "datasetId and question are required" });
    }

    const dataset = await Dataset.findOne({ _id: datasetId, user: req.user.id, fileType: "pdf" });
    if (!dataset) return res.status(404).json({ success: false, message: "PDF dataset not found" });

    const result = await runDocumentGraph(question.trim(), String(dataset._id));
    return res.status(200).json(result);
  } catch (error) {
    console.error("Document Q&A Error:", error);
    return res.status(500).json({ success: false, message: error.message || "Failed to answer document question" });
  }
};
