import express from "express";

import { askDatasetQuestion, searchDataset } from "../controllers/vectorController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/search", protect, searchDataset);
router.post("/ask", protect, askDatasetQuestion);

export default router;