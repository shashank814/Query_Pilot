
import mongoose from "mongoose";

const datasetSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    fileName: {
      type: String,
      required: true
    },

    fileType: {
      type: String,
      enum: ["csv", "xlsx", "pdf"],
      required: true
    },

    fileSize: {
      type: Number,
      required: true
    },

    totalRows: {
      type: Number,
      default: 0
    },

    totalColumns: {
      type: Number,
      default: 0
    },

    columns: {
      type: [String],
      default: []
    },

    // Spreadsheet records
    data: {
      type: [mongoose.Schema.Types.Mixed],
      default: []
    },

    // Extracted PDF content
    extractedText: {
      type: String,
      default: ""
    },

    profile: {
      type: mongoose.Schema.Types.Mixed,
      default: null
    },

    // PDF page count
    totalPages: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

const Dataset = mongoose.model("Dataset", datasetSchema);

export default Dataset;
