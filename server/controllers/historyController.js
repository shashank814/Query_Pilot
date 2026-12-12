import AnalysisHistory from "../models/AnalysisHistory.js";
import deleteHistoryService from "../services/analysis/deleteHistoryService.js";
import clearHistoryService from "../services/analysis/clearHistoryService.js";

export const getAnalysisHistory = async (req, res) => {
  try {
    const history = await AnalysisHistory.find({
      user: req.user.id
    })
      .populate("dataset", "fileName")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalHistory: history.length,
      history
    });

  } catch (error) {
    console.error("History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch analysis history"
    });
  }
};



export const deleteAnalysisHistory = async (req, res) => {
  try {
    const { id } = req.params;

    const history = await deleteHistoryService(id, req.user.id);

    if (!history) {
      return res.status(404).json({
        success: false,
        message: "History record not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Analysis history deleted successfully"
    });

  } catch (error) {
    console.error("Delete History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete history"
    });
  }
};



export const getDatasetHistory = async (req, res) => {
  try {
    const { datasetId } = req.params;

    const history = await AnalysisHistory.find({
      user: req.user.id,
      dataset: datasetId
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalHistory: history.length,
      history
    });

  } catch (error) {
    console.error("Dataset History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch dataset history"
    });
  }
};



export const clearAnalysisHistory = async (req, res) => {
  try {
    const deletedCount = await clearHistoryService(req.user.id);

    return res.status(200).json({
      success: true,
      message: "Analysis history cleared successfully",
      deletedCount
    });

  } catch (error) {
    console.error("Clear History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to clear analysis history"
    });
  }
};