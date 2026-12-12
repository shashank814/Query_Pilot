import fs from "node:fs/promises";
import fsSync from "node:fs";
import Dataset from "../models/Dataset.js";
import parseDataset from "../services/dataset/parseDataset.js";
import profileDataset from "../services/dataset/profileDataset.js";
import storeDatasetVectors from "../services/vector/datasetVectorService.js";
import deleteDatasetVectors from "../services/vector/deleteDatasetVectors.js";
import { deleteDatasetCache } from "../services/cache/cacheService.js";

export const uploadDataset = async (req, res) => {
  let dataset = null;
  let vectorIndexAttempted = false;

  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "Please upload a file" });
    }

    const parsedData = await parseDataset(req.file.path);

    if (parsedData.fileType === "pdf" && !parsedData.extractedText?.trim()) {
      return res.status(400).json({ success: false, message: "PDF contains no extractable text" });
    }

    if (parsedData.fileType !== "pdf" && parsedData.totalRows === 0) {
      return res.status(400).json({ success: false, message: "Uploaded file contains no data rows" });
    }

    const profile = parsedData.fileType === "pdf"
      ? null
      : profileDataset(parsedData.data, parsedData.columns);

    dataset = await Dataset.create({
      user: req.user.id,
      fileName: req.file.originalname,
      fileType: parsedData.fileType,
      fileSize: req.file.size,
      totalRows: parsedData.totalRows,
      totalColumns: parsedData.totalColumns,
      columns: parsedData.columns,
      data: parsedData.data,
      extractedText: parsedData.extractedText,
      totalPages: parsedData.totalPages,
      profile
    });

    // Vector indexing is needed for PDF Document Q&A, not numeric CSV/XLSX analysis.
    if (dataset.fileType === "pdf") {
      vectorIndexAttempted = true;
      const vectorResult = await storeDatasetVectors(dataset);
      if (!vectorResult?.success) {
        throw new Error(vectorResult?.message || "Could not index the PDF for Document Q&A");
      }
    }

    return res.status(201).json({
      success: true,
      message: "Dataset uploaded successfully",
      dataset: {
        id: dataset._id,
        fileName: dataset.fileName,
        fileType: dataset.fileType,
        fileSize: dataset.fileSize,
        totalRows: dataset.totalRows,
        totalColumns: dataset.totalColumns,
        columns: dataset.columns,
        totalPages: dataset.totalPages
      }
    });
  } catch (error) {
    console.error("Dataset Upload Error:", error);

    if (dataset) {
      if (vectorIndexAttempted) {
        try {
          await deleteDatasetVectors(dataset._id);
        } catch (cleanupError) {
          console.error("Vector rollback failed:", cleanupError.message);
        }
      }
      await Dataset.deleteOne({ _id: dataset._id }).catch((cleanupError) => {
        console.error("Dataset rollback failed:", cleanupError.message);
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to upload dataset"
    });
  } finally {
    if (req.file?.path && fsSync.existsSync(req.file.path)) {
      await fs.unlink(req.file.path).catch((error) => {
        console.error("Temporary upload cleanup failed:", error.message);
      });
    }
  }
};

export const getUserDatasets = async (req, res) => {
  try {
    const datasets = await Dataset.find({ user: req.user.id })
      .select("fileName fileType fileSize totalRows totalColumns columns totalPages createdAt")
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, totalDatasets: datasets.length, datasets });
  } catch (error) {
    console.error("Get Datasets Error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch datasets" });
  }
};

export const getDatasetById = async (req, res) => {
  try {
    const dataset = await Dataset.findOne({ _id: req.params.id, user: req.user.id });

    if (!dataset) {
      return res.status(404).json({ success: false, message: "Dataset not found" });
    }

    return res.status(200).json({ success: true, dataset });
  } catch (error) {
    console.error("Get Dataset Error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch dataset" });
  }
};

export const deleteDataset = async (req, res) => {
  try {
    const dataset = await Dataset.findOne({ _id: req.params.id, user: req.user.id });

    if (!dataset) {
      return res.status(404).json({ success: false, message: "Dataset not found" });
    }

    if (dataset.fileType === "pdf") {
      try {
        await deleteDatasetVectors(dataset._id);
      } catch (error) {
        // The dataset is removed from the authorized collection regardless;
        // stale vectors cannot be queried without an owned dataset record.
        console.error("PDF vector cleanup failed:", error.message);
      }
    }

    await deleteDatasetCache(String(dataset._id));
    await dataset.deleteOne();

    return res.status(200).json({ success: true, message: "Dataset deleted successfully" });
  } catch (error) {
    console.error("Delete Dataset Error:", error);
    return res.status(500).json({ success: false, message: "Failed to delete dataset" });
  }
};
