import express from "express";

import upload from "../config/multer.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { deleteDataset, getDatasetById, getUserDatasets, uploadDataset } from "../controllers/datasetController.js";

const router = express.Router();

// Upload dataset
router.post("/upload", authMiddleware, upload.single("file"), uploadDataset);

// Get logged-in user's datasets
router.get("/", authMiddleware, getUserDatasets);

// Get one dataset by ID
router.get("/:id", authMiddleware, getDatasetById);
router.delete("/:id", authMiddleware, deleteDataset);

export default router;
