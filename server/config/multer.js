import multer from "multer";
import path from "path";
import fs from "fs";
import env from "./env.js";

const uploadPath = env.UPLOAD_STORAGE_PATH;
fs.mkdirSync(uploadPath, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, callback) => callback(null, uploadPath),
  filename: (req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`;
    callback(null, uniqueName);
  }
});

const fileFilter = (req, file, callback) => {
  const extension = path.extname(file.originalname).toLowerCase();
  const allowedExtensions = [".csv", ".xlsx", ".pdf"];

  if (!allowedExtensions.includes(extension)) {
    return callback(new Error("Only CSV, XLSX, and PDF files are allowed"));
  }

  callback(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024, files: 1 }
});

export default upload;
