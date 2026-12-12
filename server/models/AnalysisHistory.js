import mongoose from "mongoose";

const analysisHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    dataset: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Dataset",
      required: true
    },
    question: {
      type: String,
      required: true
    },
    operation: {
      type: String,
      required: true
    },
    result: {
      type: mongoose.Schema.Types.Mixed,
      required: true
    }
  },
  { timestamps: true }
);

const AnalysisHistory = mongoose.model(
  "AnalysisHistory",
  analysisHistorySchema
);

export default AnalysisHistory;