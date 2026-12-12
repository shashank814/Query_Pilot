import express from "express";
import {
  getAnalysisHistory,
  deleteAnalysisHistory,
  getDatasetHistory,
  clearAnalysisHistory
} from "../controllers/historyController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getAnalysisHistory);
router.get("/dataset/:datasetId", protect, getDatasetHistory);
router.delete("/clear", protect, clearAnalysisHistory);
router.delete("/:id", protect, deleteAnalysisHistory);

export default router;
