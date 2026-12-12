import express from "express";

import { analyzeDataset } from "../controllers/analysisController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, analyzeDataset);

export default router;